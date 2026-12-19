
const CACHE_PREFIX = 'saetab-cache-';
const CACHE_VERSION = '10';
const CACHE_NAME = `${CACHE_PREFIX}${CACHE_VERSION}`;

const CORE_ASSETS = [
  '/newtab/',
  '/newtab/index.html'
];

const OPTIONAL_ASSETS = [
  '/newtab/v7.1/af.js',
  '/newtab/lsr/icons-7.zip',
  '/check.js',
  '/project/logos/saetab_main.svg'
];

const OFFLINE_RESPONSE = new Response(
  '<!DOCTYPE html><html lang="ja"><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline</title><body><h2>オフラインです</h2><p>インターネット接続を確認してください。</p></body></html>',
  {
    status: 503,
    headers: { 'Content-Type': 'text/html; charset=UTF-8' }
  }
);

const CACHEABLE_DESTINATIONS = new Set([
  'document',
  'script',
  'style',
  'image',
  'font',
  'manifest',
  'worker'
]);

function log(message, detail = '') {
  console.log(`[Saetab SW] ${message}`, detail);
}

function isCacheable(request) {
  if (request.method !== 'GET') return false;
  if (request.headers.has('range')) return false;
  if (request.headers.has('authorization')) return false;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return false;

  if (/^\/(api|functions|auth)\//.test(url.pathname)) {
    return false;
  }

  return (
    request.mode === 'navigate' ||
    CACHEABLE_DESTINATIONS.has(request.destination) ||
    /\.(html?|css|m?js|json|svg|png|jpe?g|webp|gif|ico|woff2?|ttf|otf|zip)$/i.test(url.pathname)
  );
}

async function saveToCache(cache, request, response) {
  if (!response || response.status !== 200) return false;

  if (response.type !== 'basic') return false;

  const cacheControl = response.headers.get('Cache-Control') || '';

  if (/\b(no-store|private)\b/i.test(cacheControl)) {
    log('キャッシュ対象外:', request.url);
    return false;
  }

  try {
    await cache.put(request, response.clone());
    log('キャッシュ更新:', request.url);
    return true;
  } catch (error) {
    log('キャッシュ保存失敗:', {
      url: request.url,
      error: error.message
    });
    return false;
  }
}

async function fetchAndCache(request) {
  try {
    const response = await fetch(request);

    if (response.status === 200) {
      const cache = await caches.open(CACHE_NAME);
      await saveToCache(cache, request, response);
    }

    return response;
  } catch (error) {
    log('ネットワーク取得失敗:', request.url);
    return null;
  }
}

// インストール
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);

    // 必須ファイル
    try {
      await cache.addAll(CORE_ASSETS);
      log('必須ファイルのキャッシュ完了');
    } catch (error) {
      log('必須ファイルの取得失敗:', error.message);

      // 不完全な新バージョンを残さない
      await caches.delete(CACHE_NAME);
      throw error;
    }

    // その他のファイルは個別に取得
    await Promise.allSettled(
      OPTIONAL_ASSETS.map(async (asset) => {
        const request = new Request(
          new URL(asset, self.location.origin).href
        );

        const response = await fetch(request);

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${asset}`);
        }

        await saveToCache(cache, request, response);
      })
    ).then((results) => {
      results.forEach((result, index) => {
        if (result.status === 'rejected') {
          log('追加ファイル取得失敗:', {
            asset: OPTIONAL_ASSETS[index],
            error: result.reason?.message
          });
        }
      });
    });

    await self.skipWaiting();
    log('インストール完了');
  })());
});

// 有効化・旧キャッシュ削除
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();

    await Promise.all(
      keys
        .filter((key) =>
          key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME
        )
        .map(async (key) => {
          const deleted = await caches.delete(key);
          log('旧キャッシュ削除:', { key, deleted });
        })
    );

    await self.clients.claim();
    log('有効化完了:', CACHE_NAME);
  })());
});

// キャッシュ優先 + バックグラウンド更新
self.addEventListener('fetch', (event) => {
  const request = event.request;

  if (!isCacheable(request)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cachedResponse = await cache.match(request);

    if (cachedResponse) {
      // キャッシュを即時返却
      event.waitUntil(
        fetchAndCache(request).then((response) => {
          if (response) {
            log('バックグラウンド更新完了:', request.url);
          }
        })
      );

      return cachedResponse;
    }

    // キャッシュがない場合はネットワーク取得
    const networkResponse = await fetchAndCache(request);

    if (networkResponse) {
      return networkResponse;
    }

    // オフライン時のフォールバック
    if (request.mode === 'navigate') {
      const fallback = await cache.match('/newtab/index.html');

      if (fallback) {
        log('オフラインページを表示');
        return fallback;
      }
    }

    log('利用可能なレスポンスなし:', request.url);

    return new Response('Offline - Resource unavailable', {
      status: 503,
      headers: {
        'Content-Type': 'text/plain; charset=UTF-8'
      }
    });
  })());
});

log('Service Worker 読み込み:', CACHE_NAME);
