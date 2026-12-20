(() => {
"use strict";
const DB_NAME = "WallpaperDB";
const STORE = "images";
const ICON_ZIP_URL = "./lsr/icons-7.zip?v=7";
const FALLBACK_LIGHT = "bgimg/samag4.webp";
const FALLBACK_DARK = "bgimg/samag4_dark.webp";
const HISTORY_KEY = "searchHistory";
const HIDDEN_SHORTCUTS_KEY = "hiddenShortcuts";
const LONG_PRESS_MS = 500;
const LONG_PRESS_MOVE_PX = 10;
const MAX_HISTORY = 40;
const SETTINGS_DB_NAME = "NewtabSettingsDB";
const SETTINGS_STORE = "data";
const CUSTOM_SHORTCUTS_KEY = "customShortcuts";
const CUSTOM_SHORTCUT_ICON_PREFIX = "customShortcutIcon:";
const LEGACY_LABEL_VISIBLE_KEY = "newtab.labelVisible";
const LEGACY_ICON_SIZE_KEY = "newtab.iconSize";
const FAVICON_API_URL = "https://www.google.com/s2/favicons";
const SELECTED_LANG_KEY = "selectedLang";
const MIN_SHORTCUT_QUERY_LENGTH = 2;
const SEARCH_ENGINE_KEY = "newtab.searchEngine";
const SEARCH_ENGINE_CUSTOM_KEY = "newtab.searchEngineCustomUrl";
const SEARCH_ENGINE_OPTIONS = ["google", "bing", "yahoo", "other"];
const SHORTCUT_ORDER_KEY = "newtab.shortcutOrder";
const DRAG_LONG_PRESS_MS = 420;
const DRAG_START_MOVE_PX = 8;
const PLACEHOLDER_INTRO_MS = 3000;
const PLACEHOLDER_HINT_INTERVAL_MS = 4500;
const PLACEHOLDER_TYPE_DELETE_MS = 10;
const PLACEHOLDER_TYPE_ADD_MS = 50;
const PLACEHOLDER_BATTERY_KEY = "__battery";
const PLACEHOLDER_HINT_KEYS = ["hintReorder", "hintAppVisibility", "hintWallpaper", "hintYoutube", "hintChatgpt", "hintSearchEngine"];

// アカウント同期（Artichoke 統合済み 0F8 Account: frameworks/client-service.js の window.OF8Account を使う）
const STORE_URL = "https://search3958.github.io/frameworks/client-service.js";
const SYNC_ENABLED_KEY = "newtab.syncEnabled";
const SYNC_HISTORY_KEY = "newtab/searchHistory";
const SYNC_SETTINGS_KEY = "newtab/settings";
const SETTINGS_UPDATED_AT_KEY = "newtab.settingsUpdatedAt";
const SETTINGS_SYNCED_AT_KEY = "newtab.settingsSyncedAt";
const HISTORY_CLEARED_AT_KEY = "newtab.historyClearedAt";
const ACCOUNT_URL = "https://search3958.github.io/accounts/index.html";
const SETTINGS_SYNC_DELAY_MS = 1500;

// 拡張機能
const EXT_DB_NAME = "Newtab7Extensions";
const EXT_STORE = "scripts";
const BASE122_LIB_URL = "";

const SUPPORTED_LANGS = new Set(["ja", "en", "ko", "ko-kp", "zh", "zh-tw", "ru"]);
const UI_TRANSLATIONS = {
ja: {
pageTitle: "SaeTab 7.2 Beta",
searchPlaceholder: "検索単語を入力",
appSearch: "App内検索",
management: "設定",
settings: "設定",
tabCustomize: "個人化",
tabManagement: "同期と管理",
customize: "個人化",
historyButton: "履歴",
close: "閉じる",
appNotFound: "該当するアプリが見つかりません",
appOpen: "アプリを開く",
calculate: "計算",
calculationResult: "計算結果",
googleCandidate: "Google候補",
searchHistory: "検索履歴",
historyEmpty: "履歴はありません",
shortcut: "ショートカット",
myShortcuts: "自分のショートカット",
add: "追加",
delete: "削除",
urlPlaceholder: "URLを入力",
labelPlaceholder: "ラベルを入力",
searchShortcuts: "ショートカットを検索",
shortcutNoMatch: "一致するショートカットはありません",
hideShortcut: "非表示にする",
visibleShortcuts: "ショートカットの表示設定",
visibleShortcutsHint: "オフにしたショートカットは非表示になります。",
restoreShortcuts: "すべて表示に戻す",
resetOrder: "並び順をリセット",
resetOrderDone: "並び順を初期状態に戻しました",
visibleShortcutsCount: "表示中 {shown} / {total}",
searchEngine: "検索エンジン",
engineOther: "その他",
customSearchUrl: "カスタム検索URL",
customSearchUrlHint: "%s の位置に検索語を埋め込みます。%s がない場合は末尾に連結します。",
hintReorder: "長押しで並び順を変えよう",
hintAppVisibility: "設定で表示するアプリを指定",
hintWallpaper: "設定で壁紙を変えよう",
hintYoutube: "@でYoutubeを検索",
hintChatgpt: "@でChatGPTにアクセス",
hintSearchEngine: "設定で検索エンジンを変更",
appearance: "外観",
changeWallpaper: "壁紙を変更",
managementTitle: "同期と管理",
saetab: "SaeTab 7.2 Beta",
settingsDetails: "設定方法と詳細",
simpleVersion: "簡易版",
account: "アカウント同期",
login: "ログイン",
accountManage: "アカウント管理",
syncLabel: "同期",
syncOn: "オン",
syncOff: "オフ",
syncNeedsLogin: "同期を使うにはログインが必要です。",
extensions: "拡張機能",
extensionsEmpty: "保存された拡張機能はありません",
extensionDeleteConfirm: "「{name}」を削除します。\n\n実行しますか？",
extensionsBrowse: "拡張機能とテーマを探す",
data: "データ",
resetSettings: "このデバイスのSaeTab設定をリセット",
resetAllDevices: "すべての端末からSaeTab設定をリセット",
deleteHistory: "検索履歴の削除",
information: "情報",
termsPrivacy: "利用規約 および 個人情報処理政策",
aboutMe: "私について",
language: "Language",
resetConfirm: "このデバイスのSaeTab設定をリセットします。\n\n壁紙のみが初期状態に戻ります。\n検索履歴やショートカットなど、その他のデータは削除されません。\n\n実行しますか？",
resetAllConfirm: "すべての端末のSaeTab設定をリセットします。\nアカウントに保存された設定も削除されます。\n\n実行しますか？",
deleteHistoryConfirm: "検索履歴をすべて削除します。実行しますか？",
categories: {
"Sentaro": "Sentaro",
"SK Hub": "SK Hub",
"学習と教育": "学習と教育",
"作業効率化": "作業効率化",
"コミュニケーション": "コミュニケーション",
"エンターテイメント": "エンターテイメント",
"開発・技術": "開発・技術",
"ショッピング": "ショッピング",
"情報収集と知識": "情報収集と知識"
},
shortcuts: {
"私について": "私について",
"文字カウンター": "文字カウンター",
"タイマー": "タイマー",
"ストップウォッチ": "ストップウォッチ",
"デジタル時計": "デジタル時計",
"アナログ時計": "アナログ時計",
"記録ノート": "記録ノート",
"千里馬事典": "千里馬事典",
"SKについて": "SKについて",
"ロイロノート": "ロイロノート",
"Lit講座": "Lit講座",
"リモート": "リモート",
"翻訳": "翻訳",
"Google AI検索": "Google AI検索",
"Yahoo!フリマ": "Yahoo!フリマ",
"スマートダッシュボード": "スマートダッシュボード"
}
},
en: {
pageTitle: "SaeTab 7.2 Beta",
searchPlaceholder: "Enter search terms",
appSearch: "App Search",
management: "Settings",
settings: "Settings",
tabCustomize: "Customize",
tabManagement: "Sync & manage",
customize: "Customize",
historyButton: "History",
close: "Close",
appNotFound: "No matching apps found",
appOpen: "Open app",
calculate: "Calculate",
calculationResult: "Calculation result",
googleCandidate: "Google suggestion",
searchHistory: "Search history",
historyEmpty: "No history",
shortcut: "Shortcuts",
myShortcuts: "My Shortcuts",
add: "Add",
delete: "Delete",
urlPlaceholder: "Enter URL",
labelPlaceholder: "Enter label",
searchShortcuts: "Search shortcuts",
shortcutNoMatch: "No matching shortcuts",
hideShortcut: "Hide shortcut",
visibleShortcuts: "Shortcut visibility",
visibleShortcutsHint: "Shortcuts switched off are hidden.",
restoreShortcuts: "Show all again",
resetOrder: "Reset order",
resetOrderDone: "Order restored to default",
visibleShortcutsCount: "Showing {shown} of {total}",
searchEngine: "Search engine",
engineOther: "Other",
customSearchUrl: "Custom search URL",
customSearchUrlHint: "The search query replaces %s. Without %s, it is appended to the end.",
hintReorder: "Long-press to change the order",
hintAppVisibility: "Choose which apps to show in Settings",
hintWallpaper: "Change the wallpaper in Settings",
hintYoutube: "Search YouTube with @",
hintChatgpt: "Access ChatGPT with @",
hintSearchEngine: "Change the search engine in Settings",
appearance: "Appearance",
changeWallpaper: "Change wallpaper",
managementTitle: "Manage",
saetab: "SaeTab 7.2 Beta",
settingsDetails: "Settings & details",
simpleVersion: "Simple version",
account: "Account sync",
login: "Log in",
accountManage: "Manage account",
syncLabel: "Sync",
syncOn: "On",
syncOff: "Off",
syncNeedsLogin: "Log in to use sync.",
extensions: "Extensions",
extensionsEmpty: "No saved extensions",
extensionDeleteConfirm: "Delete \"{name}\"?\n\nContinue?",
extensionsBrowse: "Browse extensions & themes",
data: "Data",
resetSettings: "Reset SaeTab settings on this device",
resetAllDevices: "Reset SaeTab settings on all devices",
deleteHistory: "Delete search history",
information: "Information",
termsPrivacy: "Terms of Use & Privacy Policy",
aboutMe: "About me",
language: "Language",
resetConfirm: "Reset SaeTab settings on this device?\n\nOnly wallpaper settings will be restored to their defaults.\nSearch history, shortcuts, and other data will not be deleted.\n\nContinue?",
resetAllConfirm: "Reset SaeTab settings on all devices?\nThe settings saved to your account will also be deleted.\n\nContinue?",
deleteHistoryConfirm: "Delete all search history?\n\nContinue?",
categories: {
"Sentaro": "Sentaro",
"SK Hub": "SK Hub",
"学習と教育": "Learning & Education",
"作業効率化": "Productivity",
"コミュニケーション": "Communication",
"エンターテイメント": "Entertainment",
"開発・技術": "Development & Technology",
"ショッピング": "Shopping",
"情報収集と知識": "Information & Knowledge"
},
shortcuts: {
"私について": "About Me",
"文字カウンター": "Character Counter",
"タイマー": "Timer",
"ストップウォッチ": "Stopwatch",
"デジタル時計": "Digital Clock",
"アナログ時計": "Analog Clock",
"記録ノート": "Record Note",
"千里馬事典": "Cheonri Dictionary",
"SKについて": "About SK",
"ロイロノート": "LoiLoNote",
"Lit講座": "Lit Course",
"リモート": "Remote Desktop",
"翻訳": "Translate",
"Google AI検索": "Google AI Search",
"Yahoo!フリマ": "Yahoo! Flea Market",
"スマートダッシュボード": "Smart Dashboard"
}
},
ko: {
pageTitle: "SaeTab 7.2 Beta",
searchPlaceholder: "검색어 입력",
appSearch: "앱 연동",
management: "설정",
settings: "설정",
tabCustomize: "커스터마이즈",
tabManagement: "동기화 및 관리",
customize: "커스터마이즈",
historyButton: "기록 표시",
close: "닫기",
appNotFound: "일치하는 앱이 없습니다",
appOpen: "앱 열기",
calculate: "계산",
calculationResult: "계산 결과",
googleCandidate: "Google 추천",
searchHistory: "검색 기록",
historyEmpty: "기록이 없습니다",
shortcut: "바로가기",
myShortcuts: "내 바로가기",
add: "추가",
delete: "삭제",
urlPlaceholder: "URL 입력",
labelPlaceholder: "라벨 입력",
searchShortcuts: "바로가기 검색",
shortcutNoMatch: "일치하는 바로가기가 없습니다",
hideShortcut: "숨기기",
visibleShortcuts: "바로가기 표시 설정",
visibleShortcutsHint: "끈 바로가기는 숨겨집니다.",
restoreShortcuts: "모두 다시 표시",
resetOrder: "순서 초기화",
resetOrderDone: "순서를 기본 상태로 되돌렸습니다",
visibleShortcutsCount: "표시 중 {shown} / {total}",
searchEngine: "검색 엔진",
engineOther: "기타",
customSearchUrl: "사용자 지정 검색 URL",
customSearchUrlHint: "검색어가 %s 위치에 들어갑니다. %s가 없으면 끝에 붙입니다.",
hintReorder: "길게 눌러 순서 변경",
hintAppVisibility: "설정에서 표시할 앱 지정",
hintWallpaper: "설정에서 배경 화면 변경",
hintYoutube: "@로 YouTube 검색",
hintChatgpt: "@로 ChatGPT 접속",
hintSearchEngine: "설정에서 검색 엔진 변경",
appearance: "외관",
changeWallpaper: "배경화면 변경",
managementTitle: "관리",
saetab: "SaeTab 7.2 Beta",
settingsDetails: "설정 방법 및 상세",
simpleVersion: "간이 버전",
data: "데이터",
resetSettings: "SaeTab 설정 초기화",
deleteHistory: "검색 기록 삭제",
information: "정보",
termsPrivacy: "이용약관 및 개인정보 처리방침",
aboutMe: "소개",
language: "언어",
resetConfirm: "이 기기의 SaeTab 설정을 초기화할까요?\n\n배경화면 설정만 기본값으로 돌아갑니다.\n검색 기록, 바로가기 및 기타 데이터는 삭제되지 않습니다.\n\n계속하시겠습니까?",
deleteHistoryConfirm: "모든 검색 기록을 삭제할까요?\n\n계속하시겠습니까?",
categories: {
"Sentaro": "Sentaro",
"SK Hub": "SK Hub",
"学習と教育": "학습 및 교육",
"作業効率化": "업무 효율",
"コミュニケーション": "커뮤니케이션",
"エンターテイメント": "엔터테인먼트",
"開発・技術": "개발 및 기술",
"ショッピング": "쇼핑",
"情報収集と知識": "정보 및 지식"
},
shortcuts: {
"私について": "소개",
"文字カウンター": "문자 카운터",
"タイマー": "타이머",
"ストップウォッチ": "스톱워치",
"デジタル時計": "디지털 시계",
"アナログ時計": "아날로그 시계",
"記録ノート": "기록 노트",
"千里馬事典": "천리마사전",
"SKについて": "SK 소개",
"ロイロノート": "LoiLoNote",
"Lit講座": "Lit 강좌",
"リモート": "원격 데스크톱",
"翻訳": "번역",
"Google AI検索": "Google AI 검색",
"Yahoo!フリマ": "Yahoo! 플리마켓",
"スマートダッシュボード": "스마트 대시보드"
}
},
"ko-kp": {
pageTitle: "SaeTab 7.2 Beta",
searchPlaceholder: "검색어를 입력하십시오",
appSearch: "응용프로그램 연동",
management: "설정",
settings: "설정",
tabCustomize: "맞춤설정",
tabManagement: "관리",
customize: "맞춤설정",
historyButton: "기록 표시",
close: "닫기",
appNotFound: "일치하는 응용프로그램이 없습니다",
appOpen: "응용프로그램 열기",
calculate: "계산",
calculationResult: "계산 결과",
googleCandidate: "Google 추천",
searchHistory: "검색 기록",
historyEmpty: "기록이 없습니다",
shortcut: "지름길",
myShortcuts: "나의 지름길",
add: "추가",
delete: "삭제",
urlPlaceholder: "URL 입력",
labelPlaceholder: "표식 입력",
searchShortcuts: "지름길 찾기",
shortcutNoMatch: "일치하는 지름길이 없습니다",
hideShortcut: "숨기기",
visibleShortcuts: "지름길 표시 설정",
visibleShortcutsHint: "끈 지름길은 숨겨집니다.",
restoreShortcuts: "모두 다시 표시",
resetOrder: "차례 초기화",
resetOrderDone: "차례를 기본 상태로 되돌였습니다",
visibleShortcutsCount: "표시중 {shown} / {total}",
searchEngine: "검색 엔진",
engineOther: "기타",
customSearchUrl: "사용자정의 검색 URL",
customSearchUrlHint: "검색어가 %s자리에 들어갑니다. %s가 없으면 끝에 붙입니다.",
hintReorder: "길게 눌러 차례 변경",
hintAppVisibility: "설정에서 표시할 앱 지정",
hintWallpaper: "설정에서 배경그림 변경",
hintYoutube: "@로 YouTube 검색",
hintChatgpt: "@로 ChatGPT 접속",
hintSearchEngine: "설정에서 검색 엔진 변경",
appearance: "외관",
changeWallpaper: "배경화면 변경",
managementTitle: "관리",
saetab: "SaeTab 7.2 Beta",
settingsDetails: "설정 방법과 상세",
simpleVersion: "간편판",
data: "자료",
resetSettings: "SaeTab 설정 초기화",
deleteHistory: "검색 기록 삭제",
information: "정보",
termsPrivacy: "리용규약 및 개인정보정책",
aboutMe: "소개",
language: "언어",
resetConfirm: "이 기기의 SaeTab 설정을 초기화하겠습니까?\n\n배경화면 설정만 기본 상태로 돌아갑니다.\n검색 기록, 지름길 및 기타 자료는 삭제되지 않습니다.\n\n계속하시겠습니까?",
deleteHistoryConfirm: "검색 기록을 모두 삭제하겠습니까?\n\n계속하시겠습니까?",
categories: {
"Sentaro": "Sentaro",
"SK Hub": "SK Hub",
"学習と教育": "학습과 교육",
"作業効率化": "작업 효률화",
"コミュニケーション": "호상교류",
"エンターテイメント": "오락",
"開発・技術": "개발과 기술",
"ショッピング": "상업",
"情報収集と知識": "정보와 지식"
},
shortcuts: {
"私について": "소개",
"文字カウンター": "문자 세기",
"タイマー": "시간기록기",
"ストップウォッチ": "초시계",
"デジタル時計": "전자시계",
"アナログ時計": "아날로그시계",
"記録ノート": "기록수첩",
"千里馬事典": "천리사전",
"SKについて": "SK 소개",
"ロイロノート": "LoiLoNote",
"Lit講座": "Lit강좌",
"リモート": "원격조종",
"翻訳": "번역",
"Google AI検索": "Google 인공지능 검색",
"Yahoo!フリマ": "Yahoo! 벼룩시장",
"スマートダッシュボード": "지능형 계기판"
}
},
zh: {
pageTitle: "SaeTab 7.2 Beta",
searchPlaceholder: "输入搜索词",
appSearch: "应用联动",
management: "设置",
settings: "设置",
tabCustomize: "自定义",
tabManagement: "同步与管理",
customize: "自定义",
historyButton: "显示历史",
close: "关闭",
appNotFound: "未找到匹配的应用",
appOpen: "打开应用",
calculate: "计算",
calculationResult: "计算结果",
googleCandidate: "Google 建议",
searchHistory: "搜索历史",
historyEmpty: "暂无历史记录",
shortcut: "快捷方式",
myShortcuts: "我的快捷方式",
add: "添加",
delete: "删除",
urlPlaceholder: "输入 URL",
labelPlaceholder: "输入标签",
searchShortcuts: "搜索快捷方式",
shortcutNoMatch: "没有匹配的快捷方式",
hideShortcut: "隐藏",
visibleShortcuts: "快捷方式显示设置",
visibleShortcutsHint: "关闭的快捷方式将被隐藏。",
restoreShortcuts: "全部恢复显示",
resetOrder: "重置排序",
resetOrderDone: "排序已恢复默认",
visibleShortcutsCount: "显示中 {shown} / {total}",
searchEngine: "搜索引擎",
engineOther: "其他",
customSearchUrl: "自定义搜索 URL",
customSearchUrlHint: "搜索词会替换 %s。如果没有 %s，则追加到末尾。",
hintReorder: "长按调整顺序",
hintAppVisibility: "在设置中指定要显示的应用",
hintWallpaper: "在设置中更换壁纸",
hintYoutube: "用 @ 搜索 YouTube",
hintChatgpt: "用 @ 访问 ChatGPT",
hintSearchEngine: "在设置中更改搜索引擎",
appearance: "外观",
changeWallpaper: "更换壁纸",
managementTitle: "管理",
saetab: "SaeTab 7.2 Beta",
settingsDetails: "设置方法与详细信息",
simpleVersion: "简易版",
data: "数据",
resetSettings: "重置 SaeTab 设置",
deleteHistory: "删除搜索历史",
information: "信息",
termsPrivacy: "使用条款及隐私政策",
aboutMe: "关于我",
language: "语言",
resetConfirm: "重置此设备上的 SaeTab 设置？\n\n仅壁纸设置会恢复默认值。\n搜索历史、快捷方式和其他数据不会被删除。\n\n继续？",
deleteHistoryConfirm: "删除全部搜索历史？\n\n继续？",
categories: {
"Sentaro": "Sentaro",
"SK Hub": "SK Hub",
"学習と教育": "学习与教育",
"作業効率化": "效率工具",
"コミュニケーション": "交流",
"エンターテイメント": "娱乐",
"開発・技術": "开发与技术",
"ショッピング": "购物",
"情報収集と知識": "信息与知识"
},
shortcuts: {
"私について": "关于我",
"文字カウンター": "字数统计",
"タイマー": "计时器",
"ストップウォッチ": "秒表",
"デジタル時計": "数字时钟",
"アナログ時計": "模拟时钟",
"記録ノート": "记录笔记",
"千里馬事典": "千里词典",
"SKについて": "关于 SK",
"ロイロノート": "LoiLoNote",
"Lit講座": "Lit 课程",
"リモート": "远程桌面",
"翻訳": "翻译",
"Google AI検索": "Google AI 搜索",
"Yahoo!フリマ": "Yahoo! 二手交易",
"スマートダッシュボード": "智能仪表板"
}
},
"zh-tw": {
pageTitle: "SaeTab 7.2 Beta",
searchPlaceholder: "輸入搜尋詞",
appSearch: "應用程式連動",
management: "設定",
settings: "設定",
tabCustomize: "自訂",
tabManagement: "同步與管理",
customize: "自訂",
historyButton: "顯示歷史",
close: "關閉",
appNotFound: "找不到符合的應用程式",
appOpen: "開啟應用程式",
calculate: "計算",
calculationResult: "計算結果",
googleCandidate: "Google 建議",
searchHistory: "搜尋紀錄",
historyEmpty: "沒有紀錄",
shortcut: "捷徑",
myShortcuts: "我的捷徑",
add: "新增",
delete: "刪除",
urlPlaceholder: "輸入 URL",
labelPlaceholder: "輸入標籤",
searchShortcuts: "搜尋捷徑",
shortcutNoMatch: "沒有符合的捷徑",
hideShortcut: "隱藏",
visibleShortcuts: "捷徑顯示設定",
visibleShortcutsHint: "關閉的捷徑將會隱藏。",
restoreShortcuts: "全部恢復顯示",
resetOrder: "重設排序",
resetOrderDone: "排序已恢復預設",
visibleShortcutsCount: "顯示中 {shown} / {total}",
searchEngine: "搜尋引擎",
engineOther: "其他",
customSearchUrl: "自訂搜尋 URL",
customSearchUrlHint: "搜尋詞會替換 %s。如果沒有 %s，則附加在末尾。",
hintReorder: "長按調整順序",
hintAppVisibility: "在設定中指定要顯示的應用程式",
hintWallpaper: "在設定中更換桌布",
hintYoutube: "用 @ 搜尋 YouTube",
hintChatgpt: "用 @ 存取 ChatGPT",
hintSearchEngine: "在設定中變更搜尋引擎",
appearance: "外觀",
changeWallpaper: "更換桌布",
managementTitle: "管理",
saetab: "SaeTab 7.2 Beta",
settingsDetails: "設定方式與詳細資訊",
simpleVersion: "簡易版",
data: "資料",
resetSettings: "重設 SaeTab 設定",
deleteHistory: "刪除搜尋紀錄",
information: "資訊",
termsPrivacy: "使用條款及隱私權政策",
aboutMe: "關於我",
language: "語言",
resetConfirm: "要重設此裝置上的 SaeTab 設定嗎？\n\n僅桌布設定會恢復預設值。\n搜尋紀錄、捷徑及其他資料不會被刪除。\n\n繼續？",
deleteHistoryConfirm: "要刪除全部搜尋紀錄嗎？\n\n繼續？",
categories: {
"Sentaro": "Sentaro",
"SK Hub": "SK Hub",
"学習と教育": "學習與教育",
"作業効率化": "效率工具",
"コミュニケーション": "社群交流",
"エンターテイメント": "娛樂",
"開発・技術": "開發與技術",
"ショッピング": "購物",
"情報収集と知識": "資訊與知識"
},
shortcuts: {
"私について": "關於我",
"文字カウンター": "字數統計",
"タイマー": "計時器",
"ストップウォッチ": "碼錶",
"デジタル時計": "數位時鐘",
"アナログ時計": "類比時鐘",
"記録ノート": "記錄筆記",
"千里馬事典": "千里辭典",
"SKについて": "關於 SK",
"ロイロノート": "LoiLoNote",
"Lit講座": "Lit 課程",
"リモート": "遠端桌面",
"翻訳": "翻譯",
"Google AI検索": "Google AI 搜尋",
"Yahoo!フリマ": "Yahoo! 二手交易",
"スマートダッシュボード": "智慧儀表板"
}
},
ru: {
pageTitle: "SaeTab 7.2 Beta",
searchPlaceholder: "Введите поисковый запрос",
appSearch: "Поиск в приложениях",
management: "Настройки",
settings: "Настройки",
tabCustomize: "Персонализация",
tabManagement: "Синхронизация и управление",
customize: "Персонализация",
historyButton: "История",
close: "Закрыть",
appNotFound: "Подходящие приложения не найдены",
appOpen: "Открыть приложение",
calculate: "Вычислить",
calculationResult: "Результат вычисления",
googleCandidate: "Предложение Google",
searchHistory: "История поиска",
historyEmpty: "История пуста",
shortcut: "Ярлыки",
myShortcuts: "Мои ярлыки",
add: "Добавить",
delete: "Удалить",
urlPlaceholder: "Введите URL",
labelPlaceholder: "Введите название",
searchShortcuts: "Поиск ярлыков",
shortcutNoMatch: "Подходящие ярлыки не найдены",
hideShortcut: "Скрыть",
visibleShortcuts: "Отображение ярлыков",
visibleShortcutsHint: "Выключенные ярлыки скрыты.",
restoreShortcuts: "Показать все",
resetOrder: "Сбросить порядок",
resetOrderDone: "Порядок восстановлен по умолчанию",
visibleShortcutsCount: "Показано {shown} из {total}",
searchEngine: "Поисковая система",
engineOther: "Другое",
customSearchUrl: "Свой URL поиска",
customSearchUrlHint: "Поисковый запрос подставляется вместо %s. Если %s нет, он добавляется в конец.",
hintReorder: "Удерживайте, чтобы изменить порядок",
hintAppVisibility: "Выберите отображаемые приложения в настройках",
hintWallpaper: "Смените обои в настройках",
hintYoutube: "Поиск на YouTube через @",
hintChatgpt: "Доступ к ChatGPT через @",
hintSearchEngine: "Смените поисковую систему в настройках",
appearance: "Внешний вид",
changeWallpaper: "Изменить обои",
managementTitle: "Управление",
saetab: "SaeTab 7.2 Beta",
settingsDetails: "Настройки и подробности",
simpleVersion: "Упрощённая версия",
data: "Данные",
resetSettings: "Сбросить настройки SaeTab",
deleteHistory: "Удалить историю поиска",
information: "Информация",
termsPrivacy: "Условия использования и политика конфиденциальности",
aboutMe: "Обо мне",
language: "Язык",
resetConfirm: "Сбросить настройки SaeTab на этом устройстве?\n\nБудут восстановлены только настройки обоев.\nИстория поиска, ярлыки и другие данные не будут удалены.\n\nПродолжить?",
deleteHistoryConfirm: "Удалить всю историю поиска?\n\nПродолжить?",
categories: {
"Sentaro": "Sentaro",
"SK Hub": "SK Hub",
"学習と教育": "Учёба и образование",
"作業効率化": "Продуктивность",
"コミュニケーション": "Общение",
"エンターテイメント": "Развлечения",
"開発・技術": "Разработка и технологии",
"ショッピング": "Покупки",
"情報収集と知識": "Информация и знания"
},
shortcuts: {
"私について": "Обо мне",
"文字カウンター": "Счётчик символов",
"タイマー": "Таймер",
"ストップウォッチ": "Секундомер",
"デジタル時計": "Цифровые часы",
"アナログ時計": "Аналоговые часы",
"記録ノート": "Заметки",
"千里馬事典": "Словарь Cheonri",
"SKについて": "О SK",
"ロイロノート": "LoiLoNote",
"Lit講座": "Курс Lit",
"リモート": "Удалённый рабочий стол",
"翻訳": "Переводчик",
"Google AI検索": "Поиск Google AI",
"Yahoo!フリマ": "Yahoo! Flea Market",
"スマートダッシュボード": "Умная панель"
}
}
};
const normalizeSelectedLanguage = (value) => {
const raw = String(value || "").trim().toLowerCase().replace(/_/g, "-");
const aliases = {"kr": "ko","ko-kr": "ko","cn": "zh","zh-cn": "zh","zh-hans": "zh","tw": "zh-tw","zh-hant": "zh-tw","kp": "ko-kp"};
const normalized = aliases[raw] || raw;
return SUPPORTED_LANGS.has(normalized) ? normalized : "ja";
};
const getSelectedLanguage = () => {
try { return normalizeSelectedLanguage(localStorage.getItem(SELECTED_LANG_KEY)); }
catch (error) { console.error("[Language] selectedLang read failed:", error); return "ja"; }
};
let currentLanguage = getSelectedLanguage();
const getCurrentTranslations = () => UI_TRANSLATIONS[currentLanguage] || UI_TRANSLATIONS.ja;
const t = (key) => { const translations = getCurrentTranslations(); return translations[key] ?? UI_TRANSLATIONS.ja[key] ?? key; };
const translateCategoryTitle = (title) => { const translations = getCurrentTranslations(); return translations.categories?.[title] || UI_TRANSLATIONS.ja.categories?.[title] || title; };
const translateShortcutName = (name) => { const translations = getCurrentTranslations(); return translations.shortcuts?.[name] || UI_TRANSLATIONS.ja.shortcuts?.[name] || name; };
const applyUILanguage = () => {
const previousLanguage = currentLanguage;
currentLanguage = getSelectedLanguage();
try {
document.documentElement.lang = currentLanguage === "zh-tw" ? "zh-TW" : currentLanguage;
document.title = t("pageTitle");

document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
const key = element.dataset.i18nPlaceholder;
if (!key) { console.error("[Language] data-i18n-placeholder key is empty."); return; }
element.placeholder = t(key);
});
document.querySelectorAll("[data-i18n]").forEach((element) => {
const key = element.dataset.i18n;
if (!key) { console.error("[Language] data-i18n key is empty."); return; }
element.textContent = t(key);
});
console.log(`[Language] UI applied: ${previousLanguage} -> ${currentLanguage}`);
} catch (error) { console.error("[Language] UI apply failed:", error); }
};
window.addEventListener("storage", (event) => {
if (event.key !== SELECTED_LANG_KEY) return;
applyUILanguage();
renderShortcuts(window._iconMap || new Map());
const openedDialog = document.querySelector(".newtab-dialog");
if (openedDialog) closeNewtabDialog(openedDialog, "language change");
console.log("[Language] selectedLang changed in another tab; UI refreshed.");
}, { passive: true });
const RE_FULL_WIDTH = /[０-９]/g;
const RE_MULTIPLY = /[×✖️xX]/g;
const RE_DIVIDE = /[÷➗]/g;
const RE_MINUS = /[ー]/g;
const RE_PLUS = /[＋]/g;
const RE_INVALID = /[^0-9+\-*/().\s]/g;
const RE_TRAIL_OPS = /[\s+\-*/().]*$/;
const RE_MATH = /^[\d\s+\-*/().]+$/;
const RE_OPERATOR = /[+\-*/]/;
const RE_URL = /^(https?:\/\/|(([a-z0-9-]+\.)+[a-z]{2,}))/i;
const RE_AT = /^@/;
const RE_WHITESPACE_AT = /@.*\s/;
const dom = {};
const cachedElements = new Map();
const getEl = (selector) => {
if (cachedElements.has(selector)) return cachedElements.get(selector);
const el = document.querySelector(selector);
if (el) cachedElements.set(selector, el);
return el;
};
let settingsDbPromise = null;
let customShortcutsCache = [];
const customShortcutIconUrls = new Map();
const openSettingsDb = () => {
if (settingsDbPromise) return settingsDbPromise;
settingsDbPromise = new Promise((resolve, reject) => {
let request;
try { request = indexedDB.open(SETTINGS_DB_NAME, 1); }
catch (error) { console.error("[Settings] IndexedDB open failed:", error); reject(error); return; }
request.onupgradeneeded = (event) => {
const db = event.target.result;
if (!db.objectStoreNames.contains(SETTINGS_STORE)) { db.createObjectStore(SETTINGS_STORE, { keyPath: "key" }); console.log("[Settings] IndexedDB store created."); }
};
request.onsuccess = () => { const db = request.result; db.onversionchange = () => db.close(); console.log("[Settings] IndexedDB ready."); resolve(db); };
request.onerror = () => { const error = request.error || new Error("IndexedDB request failed"); console.error("[Settings] IndexedDB unavailable:", error); reject(error); };
request.onblocked = () => { console.error("[Settings] IndexedDB open blocked."); };
});
return settingsDbPromise;
};
const settingsGet = async (key) => {
if (!key) { console.error("[Settings] Get failed: key is empty."); return null; }
try {
const db = await openSettingsDb();
return await new Promise((resolve, reject) => {
let request;
try { request = db.transaction(SETTINGS_STORE, "readonly").objectStore(SETTINGS_STORE).get(key); }
catch (error) { reject(error); return; }
request.onsuccess = () => resolve(request.result?.value ?? null);
request.onerror = () => reject(request.error || new Error(`IndexedDB get failed: ${key}`));
});
} catch (error) { console.error(`[Settings] Get failed: ${key}`, error); return null; }
};
const settingsPut = async (key, value) => {
if (!key) { console.error("[Settings] Put failed: key is empty."); return false; }
try {
const db = await openSettingsDb();
await new Promise((resolve, reject) => {
let request;
try { request = db.transaction(SETTINGS_STORE, "readwrite").objectStore(SETTINGS_STORE).put({ key, value }); }
catch (error) { reject(error); return; }
request.onsuccess = () => resolve();
request.onerror = () => reject(request.error || new Error(`IndexedDB put failed: ${key}`));
});
console.log(`[Settings] Saved: ${key}`);
return true;
} catch (error) { console.error(`[Settings] Save failed: ${key}`, error); return false; }
};
const settingsDelete = async (key) => {
if (!key) { console.error("[Settings] Delete failed: key is empty."); return false; }
try {
const db = await openSettingsDb();
await new Promise((resolve, reject) => {
let request;
try { request = db.transaction(SETTINGS_STORE, "readwrite").objectStore(SETTINGS_STORE).delete(key); }
catch (error) { reject(error); return; }
request.onsuccess = () => resolve();
request.onerror = () => reject(request.error || new Error(`IndexedDB delete failed: ${key}`));
});
console.log(`[Settings] Deleted: ${key}`);
return true;
} catch (error) { console.error(`[Settings] Delete failed: ${key}`, error); return false; }
};
const isValidCustomShortcut = (shortcut) => Boolean(shortcut && typeof shortcut === "object" && typeof shortcut.id === "string" && shortcut.id && typeof shortcut.name === "string" && shortcut.name.trim() && typeof shortcut.url === "string" && /^https?:\/\//i.test(shortcut.url));
const releaseCustomShortcutIconUrls = () => {
for (const url of customShortcutIconUrls.values()) { try { URL.revokeObjectURL(url); } catch (error) { console.error("[Settings] Icon URL revoke failed:", error); } }
customShortcutIconUrls.clear();
};
const loadCustomShortcutData = async () => {
releaseCustomShortcutIconUrls();
const stored = await settingsGet(CUSTOM_SHORTCUTS_KEY);
customShortcutsCache = Array.isArray(stored) ? stored.filter(isValidCustomShortcut).map(item => ({ id: item.id, name: item.name.trim(), url: item.url, iconKey: typeof item.iconKey === "string" ? item.iconKey : null })) : [];
await Promise.all(customShortcutsCache.map(async (shortcut) => {
if (!shortcut.iconKey) return;
const blob = await settingsGet(`${CUSTOM_SHORTCUT_ICON_PREFIX}${shortcut.iconKey}`);
if (!(blob instanceof Blob) || blob.size === 0) { console.error(`[Settings] Custom icon missing: ${shortcut.name}`); return; }
try { customShortcutIconUrls.set(shortcut.id, URL.createObjectURL(blob)); }
catch (error) { console.error(`[Settings] Custom icon URL creation failed: ${shortcut.name}`, error); }
}));
console.log(`[Settings] Loaded ${customShortcutsCache.length} custom shortcut(s).`);
};
const saveCustomShortcuts = async () => settingsPut(CUSTOM_SHORTCUTS_KEY, customShortcutsCache);
/* ===== 非表示ショートカット ===== */
let hiddenShortcutKeys = new Set();

// ショートカットを一意に識別するキー（組み込みはURL、自作はID）
const getShortcutKey = (link) => link.customId ? `custom:${link.customId}` : String(link.url || "");
const isShortcutHidden = (link) => hiddenShortcutKeys.has(getShortcutKey(link));
/* ===== ショートカットのカスタム並び順（長押しドラッグで保存、localStorage） ===== */
const loadShortcutOrder = () => {
  try {
    const raw = JSON.parse(localStorage.getItem(SHORTCUT_ORDER_KEY) || "[]");
    return Array.isArray(raw) ? raw.filter((value) => typeof value === "string" && value) : [];
  } catch (error) {
    console.error("[ShortcutOrder] Load failed:", error);
    return [];
  }
};
const saveShortcutOrder = (keys) => {
  try {
    const unique = [...new Set((Array.isArray(keys) ? keys : []).filter((value) => typeof value === "string" && value))];
    if (unique.length === 0) localStorage.removeItem(SHORTCUT_ORDER_KEY);
    else localStorage.setItem(SHORTCUT_ORDER_KEY, JSON.stringify(unique));
    return true;
  } catch (error) {
    console.error("[ShortcutOrder] Save failed:", error);
    return false;
  }
};
const clearShortcutOrder = () => {
  try {
    const had = loadShortcutOrder().length > 0;
    localStorage.removeItem(SHORTCUT_ORDER_KEY);
    return had;
  } catch (error) {
    console.error("[ShortcutOrder] Clear failed:", error);
    return false;
  }
};
const applyShortcutOrder = (items) => {
  const order = loadShortcutOrder();
  if (order.length === 0) return [...items];
  const index = new Map(order.map((key, i) => [key, i]));
  const known = [];
  const unknown = [];
  for (const item of items) {
    const key = item.dataset.shortcutKey || "";
    if (index.has(key)) known.push(item);
    else unknown.push(item);
  }
  known.sort((a, b) => index.get(a.dataset.shortcutKey) - index.get(b.dataset.shortcutKey));
  return [...known, ...unknown];
};

const loadHiddenShortcuts = async () => {
  const stored = await settingsGet(HIDDEN_SHORTCUTS_KEY);
  hiddenShortcutKeys = new Set(Array.isArray(stored) ? stored.filter(v => typeof v === "string") : []);
  console.log(`[Settings] Loaded ${hiddenShortcutKeys.size} hidden shortcut(s).`);
};

const saveHiddenShortcuts = () => settingsPut(HIDDEN_SHORTCUTS_KEY, [...hiddenShortcutKeys]);

const setShortcutHidden = async (key, hidden) => {
  const previous = new Set(hiddenShortcutKeys);
  if (hidden) hiddenShortcutKeys.add(key);
  else hiddenShortcutKeys.delete(key);

  const saved = await saveHiddenShortcuts();
  if (!saved) {
    hiddenShortcutKeys = previous;
    console.error(`[Settings] Hidden shortcut save failed: ${key}`);
    return false;
  }
  markSettingsChanged();
  renderShortcuts(window._iconMap || new Map());
  console.log(`[Settings] Shortcut ${hidden ? "hidden" : "shown"}: ${key}`);
  return true;
};
const normalizeShortcutUrl = (input) => {
const raw = String(input || "").trim();
if (!raw) return null;
const candidate = /^[a-z][a-z\d+\-.]*:\/\//i.test(raw) ? raw : `https://${raw}`;
try {
const url = new URL(candidate);
if (url.protocol !== "http:" && url.protocol !== "https:") { console.error(`[Settings] Unsupported shortcut protocol: ${url.protocol}`); return null; }
return url.href;
} catch (error) { console.error(`[Settings] Invalid shortcut URL: ${raw}`); return null; }
};
const buildFaviconApiUrl = (url) => {
try { const parsed = new URL(url); return `${FAVICON_API_URL}?domain=${encodeURIComponent(parsed.hostname)}&sz=128`; }
catch (error) { console.error("[Settings] Favicon URL build failed:", error); return null; }
};
const fetchAndStoreFavicon = async (shortcutId, shortcutUrl) => {
const apiUrl = buildFaviconApiUrl(shortcutUrl);
if (!apiUrl) return false;
try {
const response = await fetch(apiUrl, { method: "GET", cache: "force-cache" });
if (!response.ok) throw new Error(`HTTP ${response.status}`);
const blob = await response.blob();
if (!blob.size) throw new Error("Favicon response was empty.");
const iconKey = shortcutId;
const saved = await settingsPut(`${CUSTOM_SHORTCUT_ICON_PREFIX}${iconKey}`, blob);
if (!saved) return false;
try {
const existing = customShortcutIconUrls.get(shortcutId);
if (existing) URL.revokeObjectURL(existing);
customShortcutIconUrls.set(shortcutId, URL.createObjectURL(blob));
} catch (error) { console.error("[Settings] Favicon object URL creation failed:", error); }
console.log(`[Settings] Favicon stored: ${shortcutUrl}`);
return true;
} catch (error) { console.error(`[Settings] Favicon fetch failed: ${shortcutUrl}`, error); return false; }
};
const getShortcutCategories = ({ includeHidden = false } = {}) => {
  const visible = (link) => includeHidden || !isShortcutHidden(link);

  const customLinks = customShortcutsCache
    .map(shortcut => ({ name: shortcut.name, url: shortcut.url, bg: "var(--iconbg)", icon: null, iconUrl: customShortcutIconUrls.get(shortcut.id) || null, customId: shortcut.id }))
    .filter(visible);

  const builtInCategories = Array.isArray(SHORTCUT_DATA?.categories)
    ? SHORTCUT_DATA.categories.map((category) => ({
        ...category,
        title: translateCategoryTitle(category.title),
        links: Array.isArray(category.links)
          ? category.links.map((link) => ({ ...link, name: translateShortcutName(link.name) })).filter(visible)
          : []
      }))
    : [];

  const categories = [...builtInCategories];
  if (customLinks.length > 0) {
    categories.unshift({ title: t("myShortcuts"), links: customLinks });
    console.log(`[Shortcut] Added custom shortcut category: ${customLinks.length} item(s).`);
  } else {
    console.log("[Shortcut] Custom shortcut category hidden: 0 item(s).");
  }
  return categories;
};
const applyAppearanceSettings = () => {
const root = getEl("#mainShortcuts");
if (!root) { console.error("[Settings] Required element not found: #mainShortcuts"); return; }
for (const legacyKey of [LEGACY_LABEL_VISIBLE_KEY, LEGACY_ICON_SIZE_KEY]) {
try {
if (localStorage.getItem(legacyKey) !== null) {
localStorage.removeItem(legacyKey);
console.log(`[Settings] Removed obsolete appearance preference: ${legacyKey}`);
}
} catch (error) { console.error(`[Settings] Obsolete preference cleanup failed: ${legacyKey}`, error); }
}
console.log("[Settings] Fixed shortcut icon size applied: 52x52px.");
};
const deleteOnlyWallpaperSettings = async () => {
try {
const request = indexedDB.open(DB_NAME);
await new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error || new Error("WallpaperDB open failed")); request.onblocked = () => reject(new Error("WallpaperDB open blocked")); });
const db = request.result;
const deleteKeys = ["newtabRandom", "newtab", "light", "dark"];
if (!db.objectStoreNames.contains(STORE)) { db.close(); console.log("[Settings] Wallpaper store not found; nothing to reset."); return true; }
await new Promise((resolve, reject) => {
let transaction;
try { transaction = db.transaction(STORE, "readwrite"); const store = transaction.objectStore(STORE); for (const key of deleteKeys) store.delete(key); }
catch (error) { reject(error); return; }
transaction.oncomplete = () => resolve();
transaction.onerror = () => reject(transaction.error || new Error("Wallpaper reset transaction failed"));
transaction.onabort = () => reject(transaction.error || new Error("Wallpaper reset transaction aborted"));
});
db.close();
if (document.body) { document.body.style.removeProperty("--wallpaper-light"); document.body.style.removeProperty("--wallpaper-dark"); }
console.log("[Settings] Wallpaper reset: only SaeTab wallpaper records were deleted.");
return true;
} catch (error) { console.error("[Settings] Wallpaper reset failed:", error); return false; }
};
const deleteSearchHistory = () => {
const confirmed = window.confirm(t("deleteHistoryConfirm"));
if (!confirmed) { console.log("[Settings] Search history deletion cancelled."); return; }
try {
localStorage.removeItem(HISTORY_KEY);
historyCache = [];
writeLocal(HISTORY_CLEARED_AT_KEY, Date.now());
const historyList = getEl("#historyList");
if (historyList) historyList.replaceChildren();
console.log("[Settings] Search history deleted.");
} catch (error) { console.error("[Settings] Search history deletion failed:", error); }
};
const setWallpaper = (light, dark) => {
if (!document.body) return;
const lightUrl = light ? URL.createObjectURL(light) : FALLBACK_LIGHT;
const darkUrl = dark ? URL.createObjectURL(dark) : lightUrl;
document.body.style.setProperty("--wallpaper-light", `url("${lightUrl}")`);
document.body.style.setProperty("--wallpaper-dark", `url("${darkUrl}")`);
};
const idbGet = (db, key) => new Promise(resolve => { try { const req = db.transaction(STORE, "readonly").objectStore(STORE).get(key); req.onsuccess = () => resolve(req.result); req.onerror = () => resolve(null); } catch { resolve(null); } });
const initWallpaper = () => {
let request;
try { request = indexedDB.open(DB_NAME, 1); } catch { return; }
request.onupgradeneeded = (e) => { const db = e.target.result; if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE); };
request.onsuccess = async () => {
const db = request.result;
try {
const random = await idbGet(db, "newtabRandom");
if (Array.isArray(random?.wallpapers) && random.wallpapers.length) {
const list = random.wallpapers.filter(item => item?.light || item?.dark);
if (list.length) { const w = list[Math.floor(Math.random() * list.length)]; setWallpaper(w.light || w.dark, w.dark || w.light); return; }
}
const normal = await idbGet(db, "newtab");
if (normal?.light || normal?.dark) { setWallpaper(normal.light || normal.dark, normal.dark || normal.light); return; }
const light = await idbGet(db, "light");
const dark = await idbGet(db, "dark");
if (light?.light || dark?.dark) setWallpaper(light.light || dark.dark, dark.dark || light.light);
} catch {} finally { db.close(); }
};
};
const findEOCD = (bytes) => { const min = 22, max = 0xffff, start = Math.max(0, bytes.length - min - max); for (let i = bytes.length - min; i >= start; i--) { if (bytes[i] === 0x50 && bytes[i+1] === 0x4b && bytes[i+2] === 0x05 && bytes[i+3] === 0x06) return i; } return -1; };
const createZipReader = async (buffer) => {
const bytes = new Uint8Array(buffer);
const view = new DataView(buffer);
const eocd = findEOCD(bytes);
if (eocd < 0) throw new Error("ZIP EOCD not found");
const cdSize = view.getUint32(eocd + 12, true);
const cdOffset = view.getUint32(eocd + 16, true);
const entries = new Map();
let cursor = cdOffset;
const end = cdOffset + cdSize;
const dec = new TextDecoder();
while (cursor < end) {
if (view.getUint32(cursor, true) !== 0x02014b50) throw new Error("Invalid ZIP entry");
const cm = view.getUint16(cursor + 10, true);
const cs = view.getUint32(cursor + 20, true);
const us = view.getUint32(cursor + 24, true);
const fnLen = view.getUint16(cursor + 28, true);
const exLen = view.getUint16(cursor + 30, true);
const coLen = view.getUint16(cursor + 32, true);
const lho = view.getUint32(cursor + 42, true);
const fn = dec.decode(bytes.subarray(cursor + 46, cursor + 46 + fnLen));
entries.set(fn, { cm, cs, us, lho });
cursor += 46 + fnLen + exLen + coLen;
}
const read = async (filename) => {
const entry = entries.get(filename);
if (!entry) return null;
if (view.getUint32(entry.lho, true) !== 0x04034b50) throw new Error(`Invalid local header: ${filename}`);
const lfn = view.getUint16(entry.lho + 26, true);
const el = view.getUint16(entry.lho + 28, true);
const doff = entry.lho + 30 + lfn + el;
const comp = bytes.slice(doff, doff + entry.cs);
if (entry.cm === 0) return comp;
if (entry.cm !== 8) throw new Error(`Unsupported compression: ${entry.cm}`);
if (typeof DecompressionStream === "undefined") throw new Error("DecompressionStream unsupported");
return new Uint8Array(await new Response(new Blob([comp]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());
};
return { entries, read };
};
const loadIconsFromZip = async () => {
const res = await fetch(ICON_ZIP_URL, { cache: "force-cache" });
if (!res.ok) throw new Error(`Icon ZIP failed: ${res.status}`);
const zip = await createZipReader(await res.arrayBuffer());
const urls = new Map();
const mimeMap = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", gif: "image/gif", svg: "image/svg+xml", avif: "image/avif" };
for (const [filename] of zip.entries) {
if (filename.endsWith("/") || filename.includes("../")) continue;
try { const data = await zip.read(filename); if (!data) continue; const ext = filename.split(".").pop()?.toLowerCase(); const blob = new Blob([data], { type: mimeMap[ext] || "application/octet-stream" }); urls.set(filename, URL.createObjectURL(blob)); }
catch {}
}
return urls;
};
const SHORTCUT_DATA = {
categories: [
{
title: "Sentaro",
links: [
{ name: "私について", bg: "var(--iconbg)", url: "https://search3958.github.io/", icon: "sentaro.svg" },
{ name: "文字カウンター", bg: "var(--iconbg)", url: "https://search3958.github.io/tools/counter.html", icon: "counter.svg" },
{ name: "タイマー", bg: "var(--iconbg)", url: "https://search3958.github.io/tools/timer/ja.html", icon: "timer.svg" },
{ name: "ストップウォッチ", bg: "var(--iconbg)", url: "https://search3958.github.io/tools/stopwatch/ja.html", icon: "stopwatch.svg" },
{ name: "デジタル時計", bg: "var(--iconbg)", url: "https://search3958.github.io/tools/dclock/ja.html", icon: "dclock.svg" },
{ name: "アナログ時計", bg: "var(--iconbg)", url: "https://search3958.github.io/tools/aclock/ja.html", icon: "aclock.webp" },
{ name: "記録ノート", bg: "var(--iconbg)", url: "https://search3958.github.io/tools/girog/", icon: "girog_main.svg" },
{ name: "ToolBoard", bg: "var(--iconbg)", url: "https://search3958.github.io/toolboard", icon: "toolboard.webp" },
{ name: "Baram Code", bg: "var(--iconbg)", url: "https://search3958.github.io/baram/", icon: "baram_code_main.svg" },
{ name: "Oneul launcher", bg: "var(--iconbg)", url: "https://nidele206.github.io/product/ja/oneul-launcher", icon: "oneul-launcher.webp" },
{ name: "Wo Checker", bg: "var(--iconbg)", url: "https://nidele206.github.io/product/ja/wo-checker", icon: "wo-checker.webp" },
{ name: "Easy Flowchart", bg: "var(--iconbg)", url: "https://nidele206.github.io/product/ja/easy-flowchart", icon: "easy-flowchart.webp" },
{ name: "NaeWebp", bg: "var(--iconbg)", url: "https://search3958.github.io/namu/hiwebp/ja", icon: "hiwebp.svg" },
{ name: "NaeCSS", bg: "var(--iconbg)", url: "https://search3958.github.io/namu/hicss/ja", icon: "hicss.svg" },
{ name: "NaeJS", bg: "var(--iconbg)", url: "https://search3958.github.io/namu/hijs/ja", icon: "hijs.svg" },
{ name: "NaeHTML", bg: "var(--iconbg)", url: "https://search3958.github.io/namu/hihtml/ja", icon: "hihtml.svg" }
]
},
{
title: "SK Hub",
links: [
{ name: "SKについて", bg: "var(--iconbg)", url: "https://sk-hub.jp/", icon: "skhub.webp" },
{ name: "MALU", bg: "var(--iconbg)", url: "https://sk-hub.jp/dictionary/", icon: "skhub-malu.webp" },
{ name: "Nagi", bg: "var(--iconbg)", url: "https://sk-hub.jp/nagi/", icon: "skhub-nagi.webp" },
{ name: "SK's Toolbox", bg: "var(--iconbg)", url: "https://sk-hub.jp/toolbox/", icon: "skhub-toolbox.webp" },
{ name: "QR Drop", bg: "var(--iconbg)", url: "https://sk-hub.jp/qr-prj/", icon: "skhub-qrdrop.webp" },
{ name: "スマートダッシュボード", bg: "var(--iconbg)", url: "https://sk-hub.jp/smart-dash/", icon: "skhub-smartdash.webp" }
]
},
{
title: "学習と教育",
links: [
{ name: "Classroom", bg: "var(--iconbg)", url: "https://classroom.google.com/", icon: "classroom.webp" },
{ name: "Monoxer", bg: "#0073ff", url: "https://app.monoxer.com/", icon: "monoxer.webp" },
{ name: "MALU辞書", bg: "var(--iconbg)", url: "https://sy9-k.github.io/dictionary/", icon: "malu.png" },
{ name: "Scratch", bg: "var(--iconbg)", url: "https://scratch.mit.edu/", icon: "scratch.webp" },
{ name: "ロイロノート", bg: "var(--iconbg)", url: "https://loilonote.app/", icon: "loilo.webp" },
{ name: "Lit講座", bg: "var(--iconbg)", url: "https://member.lifeistech-lesson.jp/home", icon: "lit.webp" }
]
},
{
title: "Google",
links: [
{ name: "Gmail", bg: "var(--iconbg)", url: "https://mail.google.com/", icon: "gmail.webp" },
{ name: "Keep", bg: "var(--iconbg)", url: "https://keep.google.com/", icon: "keep.webp" },
{ name: "ドキュメント", bg: "var(--iconbg)", url: "https://docs.google.com/document/", icon: "document.webp" },
{ name: "スライド", bg: "var(--iconbg)", url: "https://docs.google.com/presentation/", icon: "slide.webp" },
{ name: "スプレッドシート", bg: "var(--iconbg)", url: "https://docs.google.com/spreadsheets/", icon: "spreadsheet.webp" },
{ name: "ドライブ", bg: "var(--iconbg)", url: "https://drive.google.com/", icon: "drive.webp" },
{ name: "Photos", bg: "var(--iconbg)", url: "https://photos.google.com/", icon: "photos.webp" },
{ name: "Forms", bg: "var(--iconbg)", url: "https://docs.google.com/forms/", icon: "forms.webp" },
{ name: "リモート", bg: "var(--iconbg)", url: "https://remotedesktop.google.com/", icon: "remotedesktop.webp" }
]
},
{
title: "作業効率化",
links: [
{ name: "ChatGPT", bg: "#fff", url: "https://chatgpt.com/", icon: "chatgpt.webp" },
{ name: "Qwen", bg: "var(--iconbg)", url: "https://chat.qwen.ai/", icon: "qwen.webp" },
{ name: "TurboWarp", bg: "var(--iconbg)", url: "https://turbowarp.org/", icon: "turbowarp.webp" },
{ name: "Copilot", bg: "var(--iconbg)", url: "https://copilot.microsoft.com/", icon: "copilot.webp" },
{ name: "Claude", bg: "var(--iconbg)", url: "https://claude.ai/", icon: "claude.webp" },
{ name: "NotebookLM", bg: "#fff", url: "https://notebooklm.google.com/?icid=home_maincta", icon: "notebooklm.webp" },
{ name: "Canva", bg: "var(--iconbg)", url: "https://www.canva.com/", icon: "canva.webp" },
{ name: "Microsoft 365", bg: "var(--iconbg)", url: "https://www.microsoft365.com", icon: "microsodt.webp" },
{ name: "翻訳", bg: "var(--iconbg)", url: "https://translate.google.com/", icon: "translate.webp" }
]
},
{
title: "コミュニケーション",
links: [
{ name: "Discord", bg: "#5618ff", url: "https://discord.com/app", icon: "discord.webp" },
{ name: "Snapchat", bg: "#fffc03", url: "https://www.snapchat.com/web/", icon: "snapchat.webp" },
{ name: "TikTok", bg: "#000000", url: "https://www.tiktok.com/", icon: "tiktok.webp" },
{ name: "Instagram", bg: "var(--iconbg)", url: "https://www.instagram.com/", icon: "instagram.webp" },
{ name: "Weverse", bg: "#27ffbf", url: "https://weverse.io/", icon: "weverse.webp" },
{ name: "WeChat", bg: "var(--iconbg)", url: "https://www.wechat.com/", icon: "wechat.webp" }
]
},
{
title: "エンターテイメント",
links: [
{ name: "Youtube", bg: "var(--iconbg)", url: "https://www.youtube.com/", icon: "youtube.webp" },
{ name: "Kahoot", bg: "#1b00a8", url: "https://kahoot.it/", icon: "kahoot.webp" },
{ name: "Netflix", bg: "var(--iconbg)", url: "https://www.netflix.com/", icon: "netflix.webp" },
{ name: "Prime Video", bg: "#0398ff", url: "https://www.amazon.co.jp/Prime-Video/", icon: "primevideo.webp" },
{ name: "Apple Music", bg: "#FB4058", url: "https://music.apple.com/jp/new", icon: "applemusic.webp" },
{ name: "Spotify", bg: "var(--iconbg)", url: "https://www.spotify.com/", icon: "spotify.webp" },
{ name: "poki", bg: "#fff", url: "https://poki.com/", icon: "poki.webp" },
{ name: "小红书", bg: "var(--iconbg)", url: "https://www.xiaohongshu.com/explore", icon: "xiaohongshu.webp" },
{ name: "X.com", bg: "#000", url: "https://x.com/", icon: "x.webp" }
]
},
{
title: "開発・技術",
links: [
{ name: "GitHub", bg: "var(--iconbg)", url: "https://github.com/", icon: "github.webp" },
{ name: "Figma", bg: "var(--iconbg)", url: "https://www.figma.com/", icon: "figma.webp" },
{ name: "Firebase", bg: "var(--iconbg)", url: "https://firebase.google.com/", icon: "firebase.webp" },
{ name: "Codepen", bg: "#000", url: "https://codepen.io/", icon: "codepen.webp" },
{ name: "AdSense", bg: "var(--iconbg)", url: "https://www.google.com/adsense/", icon: "adsense.webp" },
{ name: "Fonts", bg: "var(--iconbg)", url: "https://fonts.google.com/", icon: "fonts.webp" },
{ name: "Analytics", bg: "var(--iconbg)", url: "https://analytics.google.com/analytics/web/", icon: "analytics.webp" },
{ name: "Search Console", bg: "var(--iconbg)", url: "https://search.google.com/search-console", icon: "searchconsole.webp" },
{ name: "AdMob", bg: "var(--iconbg)", url: "https://admob.google.com/", icon: "admob.webp" }
]
},
{
title: "ショッピング",
links: [
{ name: "Amazon", bg: "#fff", url: "https://www.amazon.co.jp/", icon: "amazon.webp" },
{ name: "AliExpress", bg: "var(--iconbg)", url: "https://www.aliexpress.com/", icon: "aliexpress.webp" },
{ name: "Mercari", bg: "var(--iconbg)", url: "https://www.mercari.com/jp/", icon: "mercari.webp" },
{ name: "Yahoo!フリマ", bg: "var(--iconbg)", url: "https://paypayfleamarket.yahoo.co.jp/", icon: "pfm.webp" },
{ name: "闲鱼", bg: "#FBE74F", url: "https://2.taobao.com/", icon: "xianyu.webp" }
]
},
{
title: "情報収集と知識",
links: [
{ name: "Google AI検索", bg: "var(--iconbg)", url: "https://www.google.com/search?q=&sca_esv=b5f8bcc5c9e9d517&sxsrf=AE3TifOLFMGi2WEgIHToTWbz6pxHrjaJKA%3A1765700172965&source=hp&ei=THI-adCJOPefvr0PnN3g2Ak&iflsig=AOw8s4IAAAAAaT6AXAWcMaV5a1YrcKo_owUU2NFfS4yC&aep=22&udm=50&ved=0ahUKEwjQ39jc0byRAxX3j68BHZwuGJsQteYPCBQ&oq=&gs_lp=Egdnd3Mtd2l6IgBIAFAAWABwAHgAkAEAmAEAoAEAqgEAuAEByAEAmAIAoAIAmAMAkgcAoAcAsgcAuAcAwgcAyAcAgAgA&sclient=gws-wiz", icon: "products.webp" },
{ name: "Wikipedia", bg: "#fff", url: "https://ja.wikipedia.org/wiki/", icon: "wikipedia.webp" },
{ name: "Zenn", bg: "var(--iconbg)", url: "https://zenn.dev//", icon: "zenn.webp" },
{ name: "Qiita", bg: "var(--iconbg)", url: "https://qiita.com/", icon: "qitta.webp" },
{ name: "NAVER", bg: "#07cd85", url: "https://www.naver.com/", icon: "naver.webp" },
{ name: "Papago", bg: "var(--iconbg)", url: "https://papago.naver.com/", icon: "papago.webp" },
{ name: "Dola", bg: "var(--iconbg)", url: "https://www.dola.com/chat/", icon: "doubao.webp" },
{ name: "Kimi", bg: "#000b", url: "https://kimi.moonshot.cn/", icon: "kimi.webp" },
{ name: "Perplexity", bg: "var(--iconbg)", url: "https://www.perplexity.ai/", icon: "perproxity.webp" }
]
}
]
};
const APP_SEARCH_DATA = [
{ name: "Scratch", icon: "scratch.webp", url: "https://scratch.mit.edu/search/projects?q=", placeholder: "q" },
{ name: "YouTube", icon: "youtube.webp", url: "https://www.youtube.com/results?search_query=", placeholder: "search_query" },
{ name: "X", icon: "x.webp", url: "https://x.com/search?q=", placeholder: "q" },
{ name: "ChatGPT", icon: "chatgpt.webp", url: "https://chatgpt.com?q=", placeholder: "q" },
{ name: "Mercari", icon: "mercari.webp", url: "https://jp.mercari.com/search?keyword=", placeholder: "keyword" },
{ name: "AliExpress", icon: "aliexpress.webp", url: "https://ja.aliexpress.com/w/wholesale-.html?spm=a2g0o.home.search.0", placeholder: null, pattern: "wholesale-*.html" },
{ name: "Amazon", icon: "amazon.webp", url: "https://www.amazon.co.jp/s?k=", placeholder: "k" },
{ name: "Qiita", icon: "qitta.webp", url: "https://qiita.com/search?q=", placeholder: "q" },
{ name: "PayPayフリマ", icon: "pfm.webp", url: "https://paypayfleamarket.yahoo.co.jp/search/?page=1", placeholder: null },
{ name: "Gmail", icon: "gmail.webp", url: "https://mail.google.com/mail/q=" }
];
const APP_MAP = new Map(APP_SEARCH_DATA.map(a => [a.name.toLowerCase(), a]));
const fullWidthToHalf = (str) => { const map = { '０':'0','１':'1','２':'2','３':'3','４':'4','５':'5','６':'6','７':'7','８':'8','９':'9','＋':'+','－':'-','×':'*','÷':'/','＝':'=' }; return str.split('').map(c => map[c] || c).join(''); };
const evaluateMath = (str) => { const cleaned = fullWidthToHalf(str).trim(); if (!cleaned || !RE_MATH.test(cleaned) || !cleaned.includes('+') && !cleaned.includes('-') && !cleaned.includes('*') && !cleaned.includes('/')) return null; try { const r = Function('"use strict"; return (' + cleaned + ')')(); if (typeof r === 'number' && isFinite(r)) return `${cleaned}=${r}`; } catch {} return null; };
const resolveIconUrl = (iconName, iconMap) => { if (!iconName) return null; if (iconMap.has(iconName)) return iconMap.get(iconName); for (const [f, u] of iconMap) if (f.endsWith("/" + iconName) || f.endsWith("\\" + iconName)) return u; return null; };

/* ===== 検索履歴（ローカル） ===== */
let historyCache = null;
const getHistory = () => { if (historyCache !== null) return historyCache; try { historyCache = JSON.parse(localStorage.getItem(HISTORY_KEY)) || []; } catch { historyCache = []; } return historyCache; };
const updateHistory = (query) => {
const h = getHistory().filter((item) => normalizeHistoryItem(item)?.query !== query);
h.unshift({ query, time: Date.now() });
if (h.length > MAX_HISTORY) h.length = MAX_HISTORY;
localStorage.setItem(HISTORY_KEY, JSON.stringify(h));
historyCache = h;
};
const formatDateTime = (date) => { const m = String(date.getMonth() + 1).padStart(2, "0"); const d = String(date.getDate()).padStart(2, "0"); const h = String(date.getHours()).padStart(2, "0"); const min = String(date.getMinutes()).padStart(2, "0"); return `${m}.${d} ${h}:${min}`; };
let appSearchIconMap = null;
let lastDropdownQuery = null;
const iconCache = new Map();
const DEFAULT_SEARCH_ENGINE = "google";
let searchEngine = DEFAULT_SEARCH_ENGINE;
let customSearchEngineUrl = "";
const normalizeSearchEngine = (value) => {
  const v = String(value || "").trim().toLowerCase();
  return SEARCH_ENGINE_OPTIONS.includes(v) ? v : DEFAULT_SEARCH_ENGINE;
};
const loadSearchEngineSettings = () => {
  try {
    searchEngine = normalizeSearchEngine(localStorage.getItem(SEARCH_ENGINE_KEY));
    customSearchEngineUrl = String(localStorage.getItem(SEARCH_ENGINE_CUSTOM_KEY) || "");
  } catch (error) {
    console.error("[SearchEngine] Load failed:", error);
    searchEngine = DEFAULT_SEARCH_ENGINE;
    customSearchEngineUrl = "";
  }
  console.log(`[SearchEngine] Loaded: ${searchEngine}${searchEngine === "other" ? ` (${customSearchEngineUrl})` : ""}`);
};
const saveSearchEngineSettings = () => {
  try {
    localStorage.setItem(SEARCH_ENGINE_KEY, searchEngine);
    localStorage.setItem(SEARCH_ENGINE_CUSTOM_KEY, customSearchEngineUrl);
  } catch (error) {
    console.error("[SearchEngine] Save failed:", error);
  }
};
const buildCustomSearchUrl = (template, query) => {
  let raw = String(template || "").trim();
  if (!raw) return null;
  if (!/^[a-z][a-z\d+\-.]*:\/\//i.test(raw)) raw = `https://${raw}`;
  if (!/^https?:\/\//i.test(raw)) return null;
  const encoded = encodeURIComponent(query);
  return raw.includes("%s") ? raw.split("%s").join(encoded) : raw + encoded;
};
const MAIN_SUGGESTION_ID = "mainSuggestionDropdown";
const GOOGLE_SUGGESTION_DELAY = 120;
let mainSuggestionTimer = null;
let googleSuggestionController = null;
let mainSuggestionItems = [];
const ensureMainSuggestionDropdown = () => { let dropdown = getEl(`#${MAIN_SUGGESTION_ID}`); if (dropdown) return dropdown; if (!document.body) { console.error("[MainSuggestion] document.body not found."); return null; } dropdown = document.createElement("div"); dropdown.id = MAIN_SUGGESTION_ID; dropdown.setAttribute("role", "listbox"); if (window.matchMedia?.("(prefers-color-scheme: dark)")?.matches) dropdown.style.background = "rgba(28,28,28,0.95)"; document.body.appendChild(dropdown); cachedElements.set(`#${MAIN_SUGGESTION_ID}`, dropdown); console.log("[MainSuggestion] Dropdown created."); return dropdown; };
const setMainSuggestionVisibility = (visible) => { const dropdown = ensureMainSuggestionDropdown(); if (!dropdown) return; dropdown.style.display = visible ? "block" : "none"; };
const hideMainSuggestions = (reason = "unknown") => { if (mainSuggestionTimer) { clearTimeout(mainSuggestionTimer); mainSuggestionTimer = null; } if (googleSuggestionController) { googleSuggestionController.abort(); googleSuggestionController = null; } mainSuggestionItems = []; const dropdown = getEl(`#${MAIN_SUGGESTION_ID}`); if (dropdown) { dropdown.replaceChildren(); dropdown.style.display = "none"; } console.log(`[MainSuggestion] Hidden: ${reason}`); };
const normalizeSuggestionText = (value) => typeof value === "string" ? value.trim() : "";

/*
 * ショートカットの候補：
 * - 2文字未満の入力では出さない（1文字目からは候補にしない）
 * - 2文字以上なら、名前の先頭一致を優先し、途中一致も候補に含める
 */
const getMainAccessCandidates = (query) => {
  const q = normalizeSuggestionText(query).toLowerCase();
  if (q.length < MIN_SHORTCUT_QUERY_LENGTH) return [];

  const seen = new Set();
  const prefixMatches = [];
  const partialMatches = [];
  const categories = getShortcutCategories();

  for (const category of categories) {
    if (!category || !Array.isArray(category.links)) continue;
    for (const link of category.links) {
      if (!link?.name || !link?.url) continue;
      const name = String(link.name);
      const key = name.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      if (key.startsWith(q)) prefixMatches.push(link);
      else if (key.includes(q)) partialMatches.push(link);
    }
  }
  return [...prefixMatches, ...partialMatches].slice(0, 2);
};

const createMainSuggestionItem = (item, index) => { const button = document.createElement("button"); button.type = "button"; button.className = "app-search-item"; button.dataset.index = String(index); button.dataset.value = item.value || ""; button.dataset.action = item.action || "insert"; button.setAttribute("role", "option"); Object.assign(button.style, { width: "100%", border: "0", textAlign: "left", color: "inherit" }); const icon = document.createElement("div"); icon.className = "app-search-item-icon"; icon.style.cssText = "width:32px;height:32px;border-radius:99px;overflow:hidden;flex-shrink:0;display:flex;align-items:center;justify-content:center;"; if (item.icon) { const iconUrl = resolveAppIconUrlCached(item.icon, appSearchIconMap || new Map()); if (iconUrl) { const img = document.createElement("img"); img.src = iconUrl; img.alt = ""; img.width = 32; img.height = 32; img.style.objectFit = "contain"; img.addEventListener("error", () => { console.error(`[MainSuggestion] Icon failed: ${item.icon}`); img.remove(); }, { once: true }); icon.appendChild(img); } } if (!icon.firstChild) { icon.textContent = item.type === "math" ? "=" : item.type === "app" ? (item.label?.[0] || "") : ""; icon.style.background = "rgba(24,90,242,0)"; icon.style.fontSize = "15px"; } const name = document.createElement("span"); name.className = "app-search-item-name"; name.textContent = item.label || item.value || ""; const meta = document.createElement("span"); meta.className = "app-search-item-url"; meta.textContent = item.meta || (item.type === "math" ? t("calculate") : t("googleCandidate")); button.append(icon, name, meta); return button; };
const renderMainSuggestions = (items) => { const dropdown = ensureMainSuggestionDropdown(); if (!dropdown) return; mainSuggestionItems = Array.isArray(items) ? items.slice(0, 10) : []; dropdown.replaceChildren(); if (!mainSuggestionItems.length) { dropdown.style.display = "none"; console.log("[MainSuggestion] No candidates."); return; } const fragment = document.createDocumentFragment(); mainSuggestionItems.forEach((item, index) => { const el = createMainSuggestionItem(item, index); if (el) fragment.appendChild(el); }); dropdown.appendChild(fragment); dropdown.style.display = "block"; console.log(`[MainSuggestion] Rendered ${mainSuggestionItems.length} candidate(s). Top: ${mainSuggestionItems[0]?.label || ""}`); };
const fetchGoogleSuggestions = async (query) => { const q = normalizeSuggestionText(query); if (!q || q.startsWith("@")) { console.log("[GoogleSuggest] Skipped: app-search mode or empty query."); return []; } if (googleSuggestionController) googleSuggestionController.abort(); googleSuggestionController = new AbortController(); const uuid = localStorage.getItem("uuid") || ""; const requestUrl = "https://search-helper.takesen2278.workers.dev/?q=" + encodeURIComponent(q) + "&uuid=" + uuid; console.log(`[GoogleSuggest] Request: ${q}`); try { const response = await fetch(requestUrl, { method: "GET", cache: "force-cache", signal: googleSuggestionController.signal }); if (!response.ok) throw new Error(`HTTP ${response.status}`); const data = await response.json(); const suggestions = Array.isArray(data?.[1]) ? data[1].filter(value => typeof value === "string").map(normalizeSuggestionText).filter(Boolean) : []; console.log(`[GoogleSuggest] Received ${suggestions.length} candidate(s).`); return suggestions; } catch (error) { if (error?.name === "AbortError") { console.log("[GoogleSuggest] Request aborted."); return []; } console.error("[GoogleSuggest] Request failed:", error); return []; } finally { googleSuggestionController = null; } };
const buildMainSuggestionList = async (query) => { const q = normalizeSuggestionText(query); if (!q || q.startsWith("@")) { hideMainSuggestions("@ mode or empty query"); return; } const localItems = []; const appMatches = getMainAccessCandidates(q); for (const app of appMatches) localItems.push({ type: "app", label: app.name, value: app.name, url: app.url, icon: app.icon, meta: t("appOpen"), action: "open" }); const mathResult = evaluateMath(q); if (mathResult) localItems.push({ type: "math", label: mathResult, value: mathResult, meta: t("calculationResult"), action: "insert" }); if (localItems.length) renderMainSuggestions(localItems); else hideMainSuggestions("waiting for Google suggestions"); const googleSuggestions = await fetchGoogleSuggestions(q); const googleItems = googleSuggestions.filter(value => value.toLowerCase() !== q.toLowerCase()).filter(value => !localItems.some(item => item.label.toLowerCase() === value.toLowerCase())).slice(0, 7).map(value => ({ type: "google", label: value, value, meta: t("googleCandidate"), action: "insert" })); if (q !== normalizeSuggestionText(getEl("#searchBox")?.value || "")) { console.log("[MainSuggestion] Query changed before Google response; result ignored."); return; } renderMainSuggestions([...localItems, ...googleItems]); };
const scheduleMainSuggestions = (query) => { const q = normalizeSuggestionText(query); if (mainSuggestionTimer) { clearTimeout(mainSuggestionTimer); mainSuggestionTimer = null; } if (googleSuggestionController) { googleSuggestionController.abort(); googleSuggestionController = null; } if (!q || q.startsWith("@")) { hideMainSuggestions(q.startsWith("@") ? "app-search active" : "empty query"); return; } const localItems = []; for (const app of getMainAccessCandidates(q)) localItems.push({ type: "app", label: app.name, value: app.name, url: app.url, icon: app.icon, meta: t("appOpen"), action: "open" }); const mathResult = evaluateMath(q); if (mathResult) localItems.push({ type: "math", label: mathResult, value: mathResult, meta: t("calculationResult"), action: "insert" }); if (localItems.length) renderMainSuggestions(localItems); else hideMainSuggestions("no local candidate"); mainSuggestionTimer = setTimeout(() => { mainSuggestionTimer = null; buildMainSuggestionList(q).catch(error => console.error("[MainSuggestion] Build failed:", error)); }, GOOGLE_SUGGESTION_DELAY); console.log(`[MainSuggestion] Google request scheduled in ${GOOGLE_SUGGESTION_DELAY}ms: ${q}`); };
const applyMainSuggestion = (index = 0, mode = "tab") => { const item = mainSuggestionItems[index]; const sb = getEl("#searchBox"); if (!item || !sb) { console.error("[MainSuggestion] Cannot apply candidate: item or searchBox missing."); return false; } if (mode === "enter" && item.action === "open" && item.url) { updateHistory(item.label); console.log(`[MainSuggestion] Opening app: ${item.label}`); window.location.href = item.url; return true; } sb.value = item.value || item.label || ""; sb.focus(); const end = sb.value.length; try { sb.setSelectionRange(end, end); } catch {} scheduleMainSuggestions(sb.value); console.log(`[MainSuggestion] Candidate applied (${mode}): ${sb.value}`); return true; };
const showIntelBox = (label, iconUrl, onActivate) => {
  const box = getEl("#intelBox");
  const ans = getEl("#intelAnswer");
  if (!box || !ans) { console.error("[Intel] Required element not found: #intelBox or #intelAnswer"); return; }
  ans.replaceChildren();
  if (iconUrl) {
    const img = document.createElement("img");
    img.src = iconUrl;
    img.alt = "";
    img.style.cssText = "width:20px;height:20px;object-fit:contain;margin-right:6px;vertical-align:middle";
    ans.appendChild(img);
  }
  ans.appendChild(document.createTextNode(label || ""));
  ans.classList.remove("hide");
  if (typeof onActivate === "function") {
    ans.style.cursor = "pointer";
    ans.onclick = (e) => { e.stopPropagation(); onActivate(); };
  } else {
    ans.style.cursor = "default";
    ans.onclick = null;
  }
  box.classList.add("visible");
  console.log(`[Intel] Shown: ${label || ""}`);
};
const hideIntelBox = () => { const box = getEl("#intelBox"); const ans = getEl("#intelAnswer"); if (box) box.classList.remove("visible"); if (ans) { ans.classList.add("hide"); ans.onclick = null; } };
const searchApp = (text) => { if (!text) return null; const q = text.replace(RE_AT, '').toLowerCase().trim(); if (q.length < 1) return null; return APP_MAP.get(q) || null; };
const resolveAppIconUrlCached = (iconName, iconMap) => { if (!iconName) return null; const key = `${iconName}_${iconMap.size}`; if (iconCache.has(key)) return iconCache.get(key); const url = resolveIconUrl(iconName, iconMap); if (url) iconCache.set(key, url); return url; };
const updateIntelFromDropdown = (query) => {
  if (!query) { hideIntelBox(); return; }
  const match = APP_SEARCH_DATA.find(a => a.name.toLowerCase().includes(query.toLowerCase()));
  if (!match) { hideIntelBox(); return; }
  const iconUrl = resolveAppIconUrlCached(match.icon, appSearchIconMap || new Map());
  showIntelBox(match.name, iconUrl, () => completeAppName(match));
};
const showAppSearchDropdown = (query) => { const dropdown = getEl("#appSearchDropdown"); if (!dropdown) return; if (query === lastDropdownQuery) { updateIntelFromDropdown(query); return; } lastDropdownQuery = query; updateIntelFromDropdown(query); const filtered = query ? APP_SEARCH_DATA.filter(a => a.name.toLowerCase().includes(query.toLowerCase())) : APP_SEARCH_DATA; if (filtered.length === 0) dropdown.innerHTML = '<div style="padding:12px;text-align:center;color:#999;font-size:14px">該当するアプリが見つかりません</div>'; else dropdown.innerHTML = filtered.map(app => { const iconUrl = resolveAppIconUrlCached(app.icon, appSearchIconMap); const iconHtml = iconUrl ? `<div class="app-search-item-icon"><img src="${iconUrl}" alt="${app.name}"></div>` : `<div class="app-search-item-icon" style="background:rgba(255,255,255,0.3);display:flex;align-items:center;justify-content:center;font-size:16px">${app.name[0]}</div>`; return `<div class="app-search-item" data-url="${app.url}" data-name="${app.name}" data-placeholder="${app.placeholder || ''}">${iconHtml}<span class="app-search-item-name">${app.name}</span><span class="app-search-item-url">${app.url.replace(/=$/, "")}…</span></div>`; }).join(""); dropdown.classList.add("visible"); };
const hideAppSearchDropdown = () => { const d = getEl("#appSearchDropdown"); if (d) d.classList.remove("visible"); };
const buildAppSearchUrl = (app, query) => {
  const q = encodeURIComponent(query || "");
  if (app.name === "AliExpress") return app.url.replace("wholesale-.html", `wholesale-${q}.html`);
  if (app.url.endsWith("=")) return app.url + q;
  return app.url;
};

const navigateAppSearch = (app, query = "") => {
  if (!app) { console.error("[AppSearch] App not found."); return; }
  hideAppSearchDropdown();
  hideIntelBox();
  updateHistory(query ? `@${app.name} ${query}` : `@${app.name}`);
  const url = buildAppSearchUrl(app, query);
  console.log(`[AppSearch] Navigating: ${url}`);
  window.location.href = url;
};
const completeAppName = (app) => {
  const sb = getEl("#searchBox");
  if (!app || !sb) { console.error("[AppSearch] Complete failed: app or searchBox missing."); return; }
  sb.value = `@${app.name} `;
  sb.focus();
  const end = sb.value.length;
  try { sb.setSelectionRange(end, end); } catch {}
  hideAppSearchDropdown();
  hideIntelBox();
  hideMainSuggestions("app candidate selected");
  console.log(`[AppSearch] Completed: ${sb.value}`);
};
const parseAppQuery = (value) => {
  const body = String(value || "").trim().replace(RE_AT, "");
  const space = body.indexOf(" ");
  if (space < 0) return { name: body, query: "" };
  return { name: body.slice(0, space), query: body.slice(space + 1).trim() };
};

const performAppSearch = () => {
  const sb = getEl("#searchBox");
  if (!sb) return;
  const { name, query } = parseAppQuery(sb.value);
  if (!name) { console.log("[AppSearch] Enter ignored: app name is empty."); return; }
  const app = searchApp(name)
    || APP_SEARCH_DATA.find(a => a.name.toLowerCase().startsWith(name.toLowerCase()));
  if (!app) { console.error(`[AppSearch] No app matched: ${name}`); return; }
  navigateAppSearch(app, query);
};
const handleAppSearchClick = () => { const sb = getEl("#searchBox"); if (!sb) return; const val = sb.value; if (val === "") { sb.value = "@"; sb.focus(); showAppSearchDropdown(""); } else if (val === "@") { sb.value = ""; hideAppSearchDropdown(); hideIntelBox(); } else if (val.startsWith("@")) { const si = val.indexOf(" "); if (si > 0) sb.value = val.substring(0, si); else sb.value = ""; hideAppSearchDropdown(); hideIntelBox(); } else { sb.value = val + "@"; sb.focus(); showAppSearchDropdown(""); } };
const filterAppDropdown = () => { const sb = getEl("#searchBox"); if (!sb) return; const val = sb.value; const ai = val.lastIndexOf("@"); if (ai >= 0) { const after = val.substring(ai + 1); if (!after.includes(" ")) showAppSearchDropdown(after); else hideAppSearchDropdown(); } else hideAppSearchDropdown(); };
const performSearch = (query) => { const q = query.trim(); if (!q) return; updateHistory(q); let url = ""; switch (searchEngine) { case "google": url = `https://www.google.com/search?q=${encodeURIComponent(q)}`; break; case "bing": url = `https://www.bing.com/search?q=${encodeURIComponent(q)}`; break; case "yahoo": url = `https://search.yahoo.co.jp/search?p=${encodeURIComponent(q)}`; break; case "duckduckgo": url = `https://duckduckgo.com/?q=${encodeURIComponent(q)}`; break; case "nenara": url = `https://www.naenara.com.kp/main/search_first?sVal=${encodeURIComponent(q)}`; break; case "neighb": url = `https://search.naver.com/search.naver?query=${encodeURIComponent(q)}`; break; case "other": url = buildCustomSearchUrl(customSearchEngineUrl, q) || `https://www.google.com/search?q=${encodeURIComponent(q)}`; break; default: url = `https://www.google.com/search?q=${encodeURIComponent(q)}`; break; } console.log(`[Search] Navigate (${searchEngine}): ${url}`); window.location.href = url; };
const showHistoryDialog = () => { const history = getHistory(); createNewtabDialog(t("searchHistory"), (content, dialog) => { if (!content || !dialog) { console.error("[History] Dialog content or dialog element missing."); return; } if (history.length === 0) { const empty = document.createElement("p"); empty.className = "dialog-empty"; empty.textContent = t("historyEmpty"); content.appendChild(empty); console.log("[History] Dialog opened with no history."); return; } const list = document.createElement("ul"); history.slice(-40).reverse().forEach((item) => { const query = typeof item === "string" ? item : item?.query; if (!query) { console.error("[History] Skipped invalid history item."); return; } const time = typeof item === "string" ? null : item?.time; const dateStr = time ? formatDateTime(new Date(time)) : ""; const li = document.createElement("li"); const queryText = document.createElement("span"); queryText.textContent = query; const timeText = document.createElement("span"); timeText.textContent = dateStr; timeText.style.color = "#999"; timeText.style.fontSize = "12px"; timeText.style.whiteSpace = "nowrap"; li.append(queryText, timeText); li.addEventListener("click", () => { closeNewtabDialog(dialog, "history item"); if (query.startsWith("http://") || query.startsWith("https://")) { console.log(`[History] Opening URL from history: ${query}`); window.location.href = query; } else { console.log(`[History] Searching history item: ${query}`); performSearch(query); } }); list.appendChild(li); }); content.appendChild(list); console.log(`[History] Dialog rendered: ${list.children.length} item(s).`); }); console.log("[History] Dialog requested."); };
const closeNewtabDialog = (dialog, reason = "close") => { if (!dialog) { console.error("[Dialog] Close failed: element missing."); return; } if (!document.body.contains(dialog)) { console.error("[Dialog] Close ignored: dialog is not attached."); return; } if (dialog.dataset.closing === "true") { console.log(`[Dialog] Close already running: ${reason}`); return; } if (reason === "replaced") { dialog.remove(); console.log("[Dialog] Replaced dialog removed immediately."); return; } dialog.dataset.closing = "true"; dialog.setAttribute("aria-hidden", "true"); dialog.classList.remove("is-open"); dialog.classList.add("is-closing"); const removeDialog = () => { if (dialog.parentNode) dialog.remove(); console.log(`[Dialog] Dialog closed: ${reason}`); }; window.setTimeout(removeDialog, 170); };
const createNewtabDialog = (titleText, contentBuilder) => { if (!document.body) { console.error("[Settings] document.body not found."); return null; } const existing = document.querySelector(".newtab-dialog"); if (existing) closeNewtabDialog(existing, "replaced"); const dialog = document.createElement("div"); dialog.className = "newtab-dialog"; dialog.setAttribute("role", "dialog"); dialog.setAttribute("aria-modal", "true"); const content = document.createElement("div"); content.className = "newtab-dialog-content"; const header = document.createElement("div"); header.className = "newtab-dialog-header"; const title = document.createElement("h3"); title.className = "newtab-dialog-title"; title.textContent = titleText; const closeBtn = document.createElement("button"); closeBtn.type = "button"; closeBtn.className = "newtab-dialog-close"; closeBtn.setAttribute("aria-label", t("close")); closeBtn.textContent = "×"; closeBtn.addEventListener("click", () => closeNewtabDialog(dialog, "button")); header.append(title, closeBtn); content.appendChild(header); if (typeof contentBuilder !== "function") console.error("[Settings] Dialog content builder missing."); else contentBuilder(content, dialog); dialog.appendChild(content); dialog.addEventListener("click", (event) => { if (event.target === dialog) closeNewtabDialog(dialog, "backdrop"); }); document.body.appendChild(dialog); requestAnimationFrame(() => { if (!document.body.contains(dialog)) { console.error(`[Dialog] Open animation cancelled: ${titleText}`); return; } dialog.classList.add("is-open"); closeBtn.focus(); console.log(`[Dialog] Dialog opened: ${titleText}`); }); return dialog; };
const createSettingsSection = (parent, titleText) => { const section = document.createElement("section"); section.className = "newtab-settings-section"; const title = document.createElement("h4"); title.className = "newtab-settings-section-title"; title.textContent = titleText; section.appendChild(title); parent.appendChild(section); return section; };
const createSettingsLink = (parent, label, url) => { if (!parent) { console.error(`[Settings] Link button parent missing: ${label}`); return null; } if (!url) { console.error(`[Settings] Link URL missing: ${label}`); return null; } const button = document.createElement("button"); button.type = "button"; button.className = "newtab-settings-link"; button.textContent = label; button.title = label; button.addEventListener("click", () => { try { const opened = window.open(url, "_blank", "noopener,noreferrer"); if (!opened) { console.error(`[Settings] Could not open link: ${url}`); return; } console.log(`[Settings] Opened link: ${url}`); } catch (error) { console.error(`[Settings] Link open failed: ${url}`, error); } }); parent.appendChild(button); return button; };
const createChoiceButton = (parent, label, value, currentValue, onSelect) => { const button = document.createElement("button"); button.type = "button"; button.className = "newtab-settings-choice"; button.textContent = label; button.dataset.value = value; button.setAttribute("aria-pressed", String(value === currentValue)); button.addEventListener("click", () => { if (typeof onSelect !== "function") { console.error(`[Settings] Choice handler missing: ${label}`); return; } onSelect(value); }); parent.appendChild(button); return button; };
const refreshChoiceButtons = (group, selectedValue) => { if (!group) { console.error("[Settings] Choice group missing."); return; } group.querySelectorAll(".newtab-settings-choice").forEach((button) => { button.setAttribute("aria-pressed", String(button.dataset.value === selectedValue)); }); };

/* ===== 設定ダイアログ（個人化 / 同期と管理 を1つにまとめたタブ式） ===== */
const renderCustomShortcutDialogList = (listRoot, dialog, onChange) => { if (!listRoot) { console.error("[Settings] Custom shortcut list root missing."); return; } listRoot.replaceChildren(); for (const shortcut of customShortcutsCache) { const entry = document.createElement("div"); entry.className = "newtab-shortcut-entry"; const iconWrap = document.createElement("div"); iconWrap.className = "newtab-shortcut-entry-icon"; const iconUrl = customShortcutIconUrls.get(shortcut.id); if (iconUrl) { const img = document.createElement("img"); img.src = iconUrl; img.alt = ""; img.width = 32; img.height = 32; img.decoding = "async"; img.addEventListener("error", () => { console.error(`[Settings] Custom dialog icon failed: ${shortcut.name}`); img.remove(); }, { once: true }); iconWrap.appendChild(img); } else iconWrap.textContent = shortcut.name.slice(0, 1); const info = document.createElement("div"); info.className = "newtab-shortcut-entry-info"; const name = document.createElement("div"); name.className = "newtab-shortcut-entry-name"; name.textContent = shortcut.name; const url = document.createElement("div"); url.className = "newtab-shortcut-entry-url"; url.textContent = shortcut.url; info.append(name, url); const deleteButton = document.createElement("button"); deleteButton.type = "button"; deleteButton.className = "newtab-settings-danger"; deleteButton.textContent = t("delete"); deleteButton.addEventListener("click", async () => { const index = customShortcutsCache.findIndex(item => item.id === shortcut.id); if (index < 0) { console.error(`[Settings] Custom shortcut not found: ${shortcut.name}`); return; } const [removed] = customShortcutsCache.splice(index, 1); const saved = await saveCustomShortcuts(); await settingsDelete(`${CUSTOM_SHORTCUT_ICON_PREFIX}${removed.id}`); const iconUrlToRelease = customShortcutIconUrls.get(removed.id); if (iconUrlToRelease) { try { URL.revokeObjectURL(iconUrlToRelease); } catch (error) { console.error("[Settings] Icon URL revoke failed:", error); } customShortcutIconUrls.delete(removed.id); } if (!saved) { console.error(`[Settings] Custom shortcut metadata save failed after deleting: ${removed.name}`); return; } markSettingsChanged(); renderCustomShortcutDialogList(listRoot, dialog, onChange); renderShortcuts(window._iconMap || new Map()); if (typeof onChange === "function") onChange(); console.log(`[Settings] Custom shortcut deleted: ${removed.name}`); }); entry.append(iconWrap, info, deleteButton); listRoot.appendChild(entry); } console.log(`[Settings] Custom shortcut dialog list rendered: ${customShortcutsCache.length} item(s).`); };

/* 個人化パネル */
const buildCustomizePanel = (dialog) => {
  const panel = document.createElement("div");
  panel.className = "newtab-settings-panel";

  /* 検索エンジン */
  const engineSection = createSettingsSection(panel, t("searchEngine"));
  engineSection.dataset.settingsSection = "searchEngine";
  const engineChoices = document.createElement("div");
  engineChoices.className = "newtab-settings-row newtab-engine-choices";
  let customEngineRow = null;
  const updateEngineUI = () => {
    refreshChoiceButtons(engineChoices, searchEngine);
    if (customEngineRow) customEngineRow.hidden = searchEngine !== "other";
  };
  const selectEngine = (value) => {
    searchEngine = normalizeSearchEngine(value);
    saveSearchEngineSettings();
    updateEngineUI();
    console.log(`[SearchEngine] Selected: ${searchEngine}`);
  };
  createChoiceButton(engineChoices, "Google", "google", searchEngine, selectEngine);
  createChoiceButton(engineChoices, "Bing", "bing", searchEngine, selectEngine);
  createChoiceButton(engineChoices, "Yahoo", "yahoo", searchEngine, selectEngine);
  createChoiceButton(engineChoices, t("engineOther"), "other", searchEngine, selectEngine);
  engineSection.appendChild(engineChoices);

  customEngineRow = document.createElement("div");
  customEngineRow.className = "newtab-settings-row newtab-settings-custom-engine";
  const customEngineInput = document.createElement("input");
  customEngineInput.type = "url";
  customEngineInput.placeholder = "https://example.com/search?q=%s";
  customEngineInput.value = customSearchEngineUrl;
  customEngineInput.autocomplete = "off";
  customEngineInput.spellcheck = false;
  customEngineInput.inputMode = "url";
  customEngineInput.setAttribute("aria-label", t("customSearchUrl"));
  const customEngineHint = document.createElement("p");
  customEngineHint.className = "newtab-settings-hint";
  customEngineHint.textContent = t("customSearchUrlHint");
  customEngineInput.addEventListener("input", () => {
    customSearchEngineUrl = customEngineInput.value.trim();
    saveSearchEngineSettings();
  });
  customEngineRow.append(customEngineInput, customEngineHint);
  engineSection.appendChild(customEngineRow);
  updateEngineUI();

  const shortcutSection = createSettingsSection(panel, t("shortcut"));
  const addRow = document.createElement("div");
  addRow.className = "newtab-settings-row newtab-settings-shortcut-add";
  const urlInput = document.createElement("input");
  urlInput.type = "url";
  urlInput.placeholder = t("urlPlaceholder");
  urlInput.autocomplete = "off";
  urlInput.inputMode = "url";
  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.placeholder = t("labelPlaceholder");
  nameInput.maxLength = 80;
  nameInput.autocomplete = "off";
  const addButton = document.createElement("button");
  addButton.type = "button";
  addButton.className = "newtab-settings-action";
  addButton.textContent = t("add");
  const listRoot = document.createElement("div");
  listRoot.className = "newtab-shortcut-list";

  const refreshVisibilityList = () => { if (typeof panel.__refreshVisibilityList === "function") panel.__refreshVisibilityList(); };

  const addShortcut = async () => {
    const name = nameInput.value.trim();
    const normalizedUrl = normalizeShortcutUrl(urlInput.value);
    if (!name) { console.error("[Settings] Custom shortcut add blocked: label is empty."); nameInput.focus(); return; }
    if (!normalizedUrl) { console.error("[Settings] Custom shortcut add blocked: invalid URL."); urlInput.focus(); return; }
    const existing = customShortcutsCache.find(shortcut => shortcut.url.toLowerCase() === normalizedUrl.toLowerCase());
    if (existing) { console.error(`[Settings] Custom shortcut already exists: ${existing.name}`); return; }
    const id = typeof globalThis.crypto?.randomUUID === "function" ? globalThis.crypto.randomUUID() : `shortcut-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const iconKey = id;
    const shortcut = { id, name, url: normalizedUrl, iconKey };
    const faviconSaved = await fetchAndStoreFavicon(id, normalizedUrl);
    if (!faviconSaved) console.error(`[Settings] Custom shortcut added without stored favicon: ${name}`);
    customShortcutsCache.unshift(shortcut);
    const saved = await saveCustomShortcuts();
    if (!saved) {
      customShortcutsCache.shift();
      await settingsDelete(`${CUSTOM_SHORTCUT_ICON_PREFIX}${iconKey}`);
      const orphanUrl = customShortcutIconUrls.get(id);
      if (orphanUrl) {
        try { URL.revokeObjectURL(orphanUrl); } catch (error) { console.error("[Settings] Orphan icon URL revoke failed:", error); }
        customShortcutIconUrls.delete(id);
      }
      console.error(`[Settings] Custom shortcut add failed: ${name}`);
      return;
    }
    markSettingsChanged();
    urlInput.value = "";
    nameInput.value = "";
    renderCustomShortcutDialogList(listRoot, dialog, refreshVisibilityList);
    renderShortcuts(window._iconMap || new Map());
    refreshVisibilityList();
    console.log(`[Settings] Custom shortcut added: ${name} -> ${normalizedUrl}`);
    urlInput.focus();
  };

  addButton.addEventListener("click", () => { addShortcut().catch(error => console.error("[Settings] Custom shortcut add error:", error)); });
  urlInput.addEventListener("keydown", (event) => { if (event.key === "Enter") { event.preventDefault(); addShortcut().catch(error => console.error("[Settings] Custom shortcut add error:", error)); } });
  nameInput.addEventListener("keydown", (event) => { if (event.key === "Enter") { event.preventDefault(); addShortcut().catch(error => console.error("[Settings] Custom shortcut add error:", error)); } });
  addRow.append(urlInput, nameInput, addButton);
  shortcutSection.appendChild(addRow);
  shortcutSection.appendChild(listRoot);
  renderCustomShortcutDialogList(listRoot, dialog, refreshVisibilityList);

  /* ショートカットの表示設定：検索欄で一致したものだけ表示。非表示のものは常に表示 */
  const visibilitySection = createSettingsSection(panel, t("visibleShortcuts"));
  visibilitySection.dataset.settingsSection = "shortcuts";
  const visibilityHint = document.createElement("p");
  visibilityHint.className = "newtab-settings-hint";
  visibilityHint.textContent = t("visibleShortcutsHint");

  const searchInput = document.createElement("input");
  searchInput.type = "search";
  searchInput.placeholder = t("searchShortcuts");
  searchInput.autocomplete = "off";
  searchInput.className = "newtab-shortcut-search";

  const visibilityCount = document.createElement("p");
  visibilityCount.className = "newtab-shortcut-count";
  visibilityCount.setAttribute("aria-live", "polite");

  const toggleList = document.createElement("div");
  toggleList.className = "newtab-shortcut-toggle-list";

  const renderVisibilityList = () => {
    const query = searchInput.value.trim().toLowerCase();
    toggleList.replaceChildren();
    toggleList.hidden = query === "";
    let shownCount = 0;
    let visibleTotal = 0;
    let allTotal = 0;
    const iconMap = window._iconMap || new Map();

    for (const category of getShortcutCategories({ includeHidden: true })) {
      const linksInCategory = Array.isArray(category.links) ? category.links.filter(Boolean) : [];
      allTotal += linksInCategory.length;
      visibleTotal += linksInCategory.filter((link) => !isShortcutHidden(link)).length;
      if (query === "") continue;
      const matches = linksInCategory.filter((link) => {
        if (isShortcutHidden(link)) return true;
        return String(link.name).toLowerCase().includes(query);
      });
      if (matches.length === 0) continue;

      const group = document.createElement("div");
      group.className = "newtab-shortcut-group";
      const heading = document.createElement("div");
      heading.className = "newtab-shortcut-toggle-category";
      heading.textContent = category.title;
      group.appendChild(heading);

      const rows = document.createElement("div");
      rows.className = "newtab-shortcut-group-rows";

      for (const link of matches) {
        const key = getShortcutKey(link);
        const hidden = isShortcutHidden(link);
        const label = document.createElement("label");
        label.className = "newtab-shortcut-toggle";
        if (hidden) label.classList.add("is-hidden-shortcut");
        label.dataset.shortcutKey = key;

        const iconWrap = document.createElement("span");
        iconWrap.className = "newtab-shortcut-toggle-icon";
        const iconUrl = link.iconUrl || resolveIconUrl(link.icon, iconMap);
        if (iconUrl) {
          const img = document.createElement("img");
          img.src = iconUrl;
          img.alt = "";
          img.width = 24;
          img.height = 24;
          img.loading = "lazy";
          img.decoding = "async";
          img.addEventListener("error", () => { img.remove(); iconWrap.textContent = String(link.name || "?").slice(0, 1).toUpperCase(); }, { once: true });
          iconWrap.appendChild(img);
        } else {
          iconWrap.textContent = String(link.name || "?").slice(0, 1).toUpperCase();
        }

        const info = document.createElement("span");
        info.className = "newtab-shortcut-toggle-info";
        const name = document.createElement("span");
        name.className = "newtab-shortcut-toggle-name";
        name.textContent = link.name;
        let subText = "";
        if (link.customId) subText = String(link.url || "");
        else { try { subText = new URL(link.url).hostname.replace(/^www\./, ""); } catch { subText = ""; } }
        info.appendChild(name);
        if (subText) {
          const sub = document.createElement("span");
          sub.className = "newtab-shortcut-toggle-sub";
          sub.textContent = subText;
          info.appendChild(sub);
        }

        const switchWrap = document.createElement("span");
        switchWrap.className = "newtab-shortcut-switch";
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "newtab-shortcut-toggle-input";
        checkbox.checked = !hidden;
        checkbox.setAttribute("aria-label", link.name);
        checkbox.addEventListener("change", async () => {
          const nextHidden = !checkbox.checked;
          const ok = await setShortcutHidden(key, nextHidden);
          if (!ok) { checkbox.checked = !checkbox.checked; return; }
          console.log(`[Settings] Shortcut visibility changed: ${link.name} -> ${nextHidden ? "hidden" : "visible"}`);
          renderVisibilityList();
        });
        const track = document.createElement("span");
        track.className = "newtab-shortcut-switch-track";
        track.setAttribute("aria-hidden", "true");
        switchWrap.append(checkbox, track);

        label.append(iconWrap, info, switchWrap);
        rows.appendChild(label);
        shownCount += 1;
      }
      group.appendChild(rows);
      toggleList.appendChild(group);
    }

    if (query !== "" && shownCount === 0) {
      const empty = document.createElement("p");
      empty.className = "newtab-settings-hint newtab-shortcut-empty";
      empty.textContent = t("shortcutNoMatch");
      toggleList.appendChild(empty);
    }
    visibilityCount.textContent = t("visibleShortcutsCount").replace("{shown}", String(visibleTotal)).replace("{total}", String(allTotal));
    console.log(`[Settings] Visibility list rendered: ${shownCount} item(s), visible=${visibleTotal}/${allTotal}, query="${query}".`);
  };

  panel.__refreshVisibilityList = renderVisibilityList;
  searchInput.addEventListener("input", renderVisibilityList);

  const restoreButton = document.createElement("button");
  restoreButton.type = "button";
  restoreButton.className = "newtab-settings-action";
  restoreButton.textContent = t("restoreShortcuts");
  restoreButton.addEventListener("click", async () => {
    const previous = new Set(hiddenShortcutKeys);
    hiddenShortcutKeys.clear();
    const saved = await saveHiddenShortcuts();
    if (!saved) { hiddenShortcutKeys = previous; console.error("[Settings] Restore shortcuts failed."); return; }
    markSettingsChanged();
    renderShortcuts(window._iconMap || new Map());
    renderVisibilityList();
  });

  const resetOrderButton = document.createElement("button");
  resetOrderButton.type = "button";
  resetOrderButton.className = "newtab-settings-action newtab-reset-order";
  resetOrderButton.textContent = t("resetOrder");
  const orderHint = document.createElement("p");
  orderHint.className = "newtab-settings-hint newtab-reset-order-feedback";
  orderHint.setAttribute("aria-live", "polite");
  orderHint.hidden = true;
  let orderFeedbackTimer = 0;
  const syncResetOrderButton = () => {
    const hasOrder = loadShortcutOrder().length > 0;
    resetOrderButton.disabled = !hasOrder;
    resetOrderButton.classList.toggle("is-disabled", !hasOrder);
  };
  resetOrderButton.addEventListener("click", () => {
    if (!loadShortcutOrder().length) { syncResetOrderButton(); return; }
    clearShortcutOrder();
    renderShortcuts(window._iconMap || new Map());
    syncResetOrderButton();
    orderHint.textContent = t("resetOrderDone");
    orderHint.hidden = false;
    window.clearTimeout(orderFeedbackTimer);
    orderFeedbackTimer = window.setTimeout(() => { orderHint.hidden = true; }, 2200);
    console.log("[ShortcutOrder] Reset from settings.");
  });
  syncResetOrderButton();

  const visibilityActions = document.createElement("div");
  visibilityActions.className = "newtab-settings-links newtab-shortcut-actions";
  visibilityActions.append(restoreButton, resetOrderButton);
  visibilitySection.append(visibilityHint, searchInput, visibilityCount, toggleList, visibilityActions, orderHint);
  renderVisibilityList();

  const appearanceSection = createSettingsSection(panel, t("appearance"));
  appearanceSection.dataset.settingsSection = "wallpaper";
  const wallpaperRow = document.createElement("div");
  wallpaperRow.className = "newtab-settings-row";
  createSettingsLink(wallpaperRow, t("changeWallpaper"), "https://search3958.github.io/project/images/2/");
  appearanceSection.appendChild(wallpaperRow);

  return panel;
};

/* 同期と管理パネル（中身は読み込み後に差し込む） */
const buildManagementContent = (panel, dialog, loggedIn, extensions, reopenSettings) => {
  const syncOn = loggedIn && isSyncEnabled();

  const newtabSection = createSettingsSection(panel, t("saetab"));
  const newtabLinks = document.createElement("div");
  newtabLinks.className = "newtab-settings-links";
  createSettingsLink(newtabLinks, t("settingsDetails"), "https://search3958.github.io/i/saetab/");
  createSettingsLink(newtabLinks, t("simpleVersion"), "https://search3958.github.io/newtab/newtab-simple");
  newtabSection.appendChild(newtabLinks);

  const accountSection = createSettingsSection(panel, t("account"));
  const accountButton = document.createElement("button");
  accountButton.type = "button";
  accountButton.className = "newtab-settings-action";
  accountButton.textContent = loggedIn ? t("accountManage") : t("login");
  accountButton.addEventListener("click", () => {
    if (loggedIn) window.open(ACCOUNT_URL, "_blank", "noopener,noreferrer");
    else loginWithPopup().catch((error) => console.error("[Account] Login error:", error));
  });
  accountSection.appendChild(accountButton);

  const syncTitle = document.createElement("span");
  syncTitle.textContent = t("syncLabel");
  const syncChoices = document.createElement("div");
  syncChoices.className = "newtab-settings-row";
  createChoiceButton(syncChoices, t("syncOn"), "true", String(syncOn), () => setSyncEnabledFromUI(true, { syncChoices, dialog }));
  createChoiceButton(syncChoices, t("syncOff"), "false", String(syncOn), () => setSyncEnabledFromUI(false, { syncChoices, dialog }));
  accountSection.append(syncTitle, syncChoices);
  if (!loggedIn) {
    const hint = document.createElement("p");
    hint.className = "newtab-settings-hint";
    hint.textContent = t("syncNeedsLogin");
    accountSection.appendChild(hint);
  }

  const extensionSection = createSettingsSection(panel, t("extensions"));
  if (extensions.length === 0) {
    const empty = document.createElement("p");
    empty.className = "newtab-settings-hint";
    empty.textContent = t("extensionsEmpty");
    extensionSection.appendChild(empty);
  }
  for (const ext of extensions) {
    const row = document.createElement("div");
    row.className = "newtab-settings-row";
    const name = document.createElement("span");
    name.textContent = ext.name;
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "newtab-settings-danger";
    deleteButton.textContent = t("delete");
    deleteButton.addEventListener("click", async () => {
      if (!window.confirm(t("extensionDeleteConfirm").replace("{name}", ext.name))) return;
      try { await deleteExtension(ext.id); }
      catch (error) { console.error("[Ext] Delete failed:", error); return; }
      await reopenSettings("management");
    });
    row.append(name, deleteButton);
    extensionSection.appendChild(row);
  }
  const extensionLinks = document.createElement("div");
  extensionLinks.className = "newtab-settings-links";
  createSettingsLink(extensionLinks, t("extensionsBrowse"), "https://search3958.github.io/newtab/extensions/");
  extensionSection.appendChild(extensionLinks);

  const dataSection = createSettingsSection(panel, t("data"));
  const resetDeviceButton = document.createElement("button");
  resetDeviceButton.type = "button";
  resetDeviceButton.className = "newtab-settings-action";
  resetDeviceButton.textContent = t("resetSettings");
  resetDeviceButton.addEventListener("click", () => { resetNewtabSettings(false).catch((error) => console.error("[Settings] Reset error:", error)); });
  dataSection.appendChild(resetDeviceButton);

  const resetAllButton = document.createElement("button");
  resetAllButton.type = "button";
  resetAllButton.className = "newtab-settings-danger";
  resetAllButton.textContent = t("resetAllDevices");
  resetAllButton.dataset.syncRequired = "true";
  resetAllButton.hidden = !syncOn;
  resetAllButton.style.display = syncOn ? "" : "none";
  resetAllButton.addEventListener("click", () => {
    if (!isSyncEnabled()) { console.error("[Settings] All-device reset blocked: sync is off."); return; }
    resetNewtabSettings(true).catch((error) => console.error("[Settings] Reset error:", error));
  });
  dataSection.appendChild(resetAllButton);

  const deleteHistoryButton = document.createElement("button");
  deleteHistoryButton.type = "button";
  deleteHistoryButton.className = "newtab-settings-danger";
  deleteHistoryButton.textContent = t("deleteHistory");
  deleteHistoryButton.addEventListener("click", deleteSearchHistory);
  dataSection.appendChild(deleteHistoryButton);

  const infoSection = createSettingsSection(panel, t("information"));
  const infoLinks = document.createElement("div");
  infoLinks.className = "newtab-settings-links";
  createSettingsLink(infoLinks, t("termsPrivacy"), "https://search3958.github.io/policies/");
  createSettingsLink(infoLinks, t("aboutMe"), "https://search3958.github.io/");
  createSettingsLink(infoLinks, t("language"), "https://search3958.github.io/accounts/lang?next=https://search3958.github.io/newtab/");
  infoSection.appendChild(infoLinks);
  console.log(`[Settings] Management panel loaded: loggedIn=${loggedIn}, extensions=${extensions.length}, sync=${syncOn}.`);
};

/* 設定ダイアログを開く。initialTab は "customize"（個人化）か "management"（同期と管理） */
const showSettingsDialog = async (initialTab = "customize") => {
  let managementPanel = null;
  let dialogContent = null;

  const dialog = createNewtabDialog(t("settings"), (content, dialogEl) => {
    dialogContent = content;
    const tabBar = document.createElement("div");
    tabBar.className = "newtab-settings-row newtab-settings-tabs";

    const customizePanel = buildCustomizePanel(dialogEl);
    managementPanel = document.createElement("div");
    managementPanel.className = "newtab-settings-panel";
    const loading = document.createElement("p");
    loading.className = "newtab-settings-hint";
    loading.textContent = "…";
    loading.setAttribute("aria-live", "polite");
    managementPanel.appendChild(loading);

    const panels = { customize: customizePanel, management: managementPanel };
    const selectTab = (name) => {
      for (const [key, el] of Object.entries(panels)) el.hidden = key !== name;
      tabBar.querySelectorAll(".newtab-settings-choice").forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.value === name));
      });
    };
    createChoiceButton(tabBar, t("tabCustomize"), "customize", initialTab, selectTab);
    createChoiceButton(tabBar, t("tabManagement"), "management", initialTab, selectTab);

    content.append(tabBar, customizePanel, managementPanel);
    selectTab(initialTab === "management" ? "management" : "customize");
  });

  if (!dialog || !managementPanel) {
    console.error("[Settings] Settings dialog could not be created.");
    return;
  }

  const [loggedIn, extensions] = await Promise.all([isLoggedIn(), listExtensionsSafe()]);
  if (!document.body.contains(dialog) || dialog.dataset.closing === "true") {
    console.log("[Settings] Management content load ignored: dialog is no longer open.");
    return;
  }
  managementPanel.replaceChildren();
  buildManagementContent(managementPanel, dialog, loggedIn, extensions, showSettingsDialog);
  console.log(`[Settings] Settings dialog opened (tab=${initialTab}).`);
};

/* ===== アカウント同期（Artichoke 統合済み 0F8 Account。client-service.js は必要になったときだけ読み込む） ===== */
const readNumber = (key) => { try { const n = Number(localStorage.getItem(key)); return Number.isFinite(n) ? n : 0; } catch { return 0; } };
const writeLocal = (key, value) => { try { localStorage.setItem(key, String(value)); return true; } catch (error) { console.error(`[Sync] localStorage write failed: ${key}`, error); return false; } };
const removeLocal = (key) => { try { localStorage.removeItem(key); } catch (error) { console.error(`[Sync] localStorage remove failed: ${key}`, error); } };
const isSyncEnabled = () => { try { return localStorage.getItem(SYNC_ENABLED_KEY) === "true"; } catch { return false; } };

let storeLoadPromise = null;
// Artichoke 統合済み 0F8 Account（frameworks/client-service.js が定義する window.OF8Account）。
// ログインは Artichoke のログイン画面（ポップアップ）で行い、使えないときは従来の 0F8 ログインへフォールバックする。
// 0F8 の OF8Account と同じ形（login・isLoggedIn・accountInfo・getItem・setItem・removeItem）で使える
const ensureStore = () => {
if (window.OF8Account) return Promise.resolve(window.OF8Account);
if (storeLoadPromise) return storeLoadPromise;
storeLoadPromise = new Promise((resolve, reject) => {
  const fail = (error) => { storeLoadPromise = null; reject(error); };
  const done = () => {
    if (window.OF8Account) resolve(window.OF8Account);
    else fail(new Error("Account service unavailable."));
  };
  const existing = document.querySelector(`script[src="${STORE_URL}"]`);
  if (existing) {
    existing.addEventListener("load", done, { once: true });
    existing.addEventListener("error", () => fail(new Error("Account service failed to load.")), { once: true });
    return;
  }
  const script = document.createElement("script");
  script.src = STORE_URL;
  script.async = true;
  script.addEventListener("load", done, { once: true });
  script.addEventListener("error", () => fail(new Error("Account service failed to load.")), { once: true });
  document.head.appendChild(script);
});
return storeLoadPromise;
};

const isLoggedIn = async () => {
try { const store = await ensureStore(); return Boolean(await store.isLoggedIn()); }
catch (error) { console.error("[Sync] Login check failed:", error); return false; }
};
const canSync = async () => isSyncEnabled() && await isLoggedIn();
const remoteGet = async (key) => {
const store = await ensureStore();
const raw = await store.getItem(key);
if (raw == null || raw === "") return null;
try { return JSON.parse(raw); }
catch (error) { console.error(`[Sync] Invalid remote JSON: ${key}`, error); return null; }
};
const remoteSet = async (key, value) => { const store = await ensureStore(); return store.setItem(key, JSON.stringify(value)); };

/* --- ログイン（専用ポップアップ） --- */
const loginWithPopup = async () => {
try {
const store = await ensureStore();
const result = await store.login();
const saved = writeLocal(SYNC_ENABLED_KEY, "true");
if (!saved) console.error("[Account] Login succeeded, but the default sync setting could not be saved.");
console.log(`[Account] Logged in: ${result?.account?.name || ""}`);
// Do not wait for network synchronization before refreshing the settings dialog.
syncOnOpen().catch((error) => console.error("[Sync] Post-login sync failed:", error));
} catch (error) { const cancelled = !!(error && (error.code === "sk/rp-cancelled" || error.message === "ログイン画面が閉じられました。")); if (!cancelled) { console.error("[Account] Login failed:", error); window.alert(error && (error.code === "sk/rp-blocked" || error.code === "popup_blocked") ? "ログインのウィンドウを開けませんでした。ポップアップを許可してください。" : "ログインできませんでした。"); } }
await showSettingsDialog("management");
};

/* --- 検索履歴の同期（SaeTab起動時のみ） --- */
const normalizeHistoryItem = (item) => {
const query = typeof item === "string" ? item : item?.query;
if (typeof query !== "string" || !query.trim()) return null;
return { query, time: typeof item === "string" ? 0 : Number(item.time) || 0 };
};
const mergeHistory = (lists, clearedAt) => {
const newest = new Map();
for (const list of lists) {
if (!Array.isArray(list)) continue;
for (const raw of list) {
const item = normalizeHistoryItem(raw);
if (!item || (clearedAt > 0 && item.time <= clearedAt)) continue;
const prev = newest.get(item.query);
if (!prev || item.time > prev.time) newest.set(item.query, item);
}
}
return [...newest.values()].sort((a, b) => b.time - a.time).slice(0, MAX_HISTORY);
};
const runHistorySync = async (reason) => {
if (!(await canSync())) return false;
const remote = await remoteGet(SYNC_HISTORY_KEY);
const remoteItems = Array.isArray(remote?.items) ? remote.items : [];
const clearedAt = Math.max(readNumber(HISTORY_CLEARED_AT_KEY), Number(remote?.clearedAt) || 0);
const merged = mergeHistory([getHistory(), remoteItems], clearedAt);
localStorage.setItem(HISTORY_KEY, JSON.stringify(merged));
historyCache = merged;
writeLocal(HISTORY_CLEARED_AT_KEY, clearedAt);
const unchanged = remote && JSON.stringify(remote.items) === JSON.stringify(merged) && (Number(remote.clearedAt) || 0) === clearedAt;
if (!unchanged) await remoteSet(SYNC_HISTORY_KEY, { items: merged, clearedAt, updatedAt: Date.now() });
console.log(`[Sync] History synced (${reason}): ${merged.length} item(s).`);
return true;
};
let historySyncChain = Promise.resolve(false);
const syncSearchHistory = (reason = "open") => {
historySyncChain = historySyncChain.then(() => runHistorySync(reason)).catch((error) => { console.error("[Sync] History sync failed:", error); return false; });
return historySyncChain;
};

/* --- 設定の同期（変更時刻ベース） --- */
let settingsSyncTimer = null;
let settingsSyncChain = Promise.resolve(false);
const getSettingsSnapshot = () => ({
  customShortcuts: customShortcutsCache.map(({ id, name, url }) => ({ id, name, url })),
  hiddenShortcuts: [...hiddenShortcutKeys],
});
const markSettingsChanged = () => {
writeLocal(SETTINGS_UPDATED_AT_KEY, Date.now());
clearTimeout(settingsSyncTimer);
settingsSyncTimer = setTimeout(() => syncSettings("debounced"), SETTINGS_SYNC_DELAY_MS);
};
const pushSettings = async (updatedAt) => {
await remoteSet(SYNC_SETTINGS_KEY, { updatedAt, ...getSettingsSnapshot() });
writeLocal(SETTINGS_SYNCED_AT_KEY, updatedAt);
console.log(`[Sync] Settings pushed: ${updatedAt}`);
};
const applyRemoteSettings = async (remote) => {
hiddenShortcutKeys = new Set(Array.isArray(remote.hiddenShortcuts) ? remote.hiddenShortcuts.filter(v => typeof v === "string") : []);
await saveHiddenShortcuts();
const previous = customShortcutsCache;
const incoming = (Array.isArray(remote.customShortcuts) ? remote.customShortcuts : []).filter(isValidCustomShortcut);
customShortcutsCache = incoming.map((s) => ({ id: s.id, name: s.name.trim(), url: s.url, iconKey: s.id }));
await saveCustomShortcuts();

for (const old of previous) {
if (incoming.some((s) => s.id === old.id)) continue;
await settingsDelete(`${CUSTOM_SHORTCUT_ICON_PREFIX}${old.id}`);
const url = customShortcutIconUrls.get(old.id);
if (url) { URL.revokeObjectURL(url); customShortcutIconUrls.delete(old.id); }
}
for (const s of customShortcutsCache) if (!customShortcutIconUrls.has(s.id)) await fetchAndStoreFavicon(s.id, s.url);

const updatedAt = Number(remote.updatedAt) || 0;
writeLocal(SETTINGS_UPDATED_AT_KEY, updatedAt);
writeLocal(SETTINGS_SYNCED_AT_KEY, updatedAt);
applyAppearanceSettings();
renderShortcuts(window._iconMap || new Map());
};
const resetLocalAppearance = (updatedAt) => {
removeLocal(LEGACY_LABEL_VISIBLE_KEY);
removeLocal(LEGACY_ICON_SIZE_KEY);
writeLocal(SETTINGS_UPDATED_AT_KEY, updatedAt);
applyAppearanceSettings();
};
const runSettingsSync = async (reason) => {
if (!(await canSync())) return false;
const localAt = readNumber(SETTINGS_UPDATED_AT_KEY);
const syncedAt = readNumber(SETTINGS_SYNCED_AT_KEY);
const remote = await remoteGet(SYNC_SETTINGS_KEY);

if (!remote) {
if (syncedAt > 0) {
resetLocalAppearance(0);
removeLocal(SETTINGS_SYNCED_AT_KEY);
renderShortcuts(window._iconMap || new Map());
console.log("[Sync] Settings were reset on another device.");
return true;
}
if (localAt > 0) await pushSettings(localAt);
return true;
}

const remoteAt = Number(remote.updatedAt) || 0;
if (localAt === 0 || remoteAt > localAt) await applyRemoteSettings(remote);
else if (localAt > remoteAt) await pushSettings(localAt);
else writeLocal(SETTINGS_SYNCED_AT_KEY, remoteAt);
console.log(`[Sync] Settings synced (${reason}).`);
return true;
};
const syncSettings = (reason = "open") => {
settingsSyncChain = settingsSyncChain.then(() => runSettingsSync(reason)).catch((error) => { console.error("[Sync] Settings sync failed:", error); return false; });
return settingsSyncChain;
};

/* --- SaeTab起動時の同期 --- */
const syncOnOpen = async () => {
if (!(await canSync())) return;
await Promise.allSettled([syncSearchHistory("open"), syncSettings("open")]);
};

// If an existing login has no saved preference yet, enable sync as the default.
// An explicit previous choice of "off" is preserved.
const initializeAccountSync = async () => {
let storedPreference = null;
try { storedPreference = localStorage.getItem(SYNC_ENABLED_KEY); }
catch (error) { console.error("[Sync] Could not read the saved sync preference:", error); }
const loggedIn = await isLoggedIn();
if (loggedIn && storedPreference === null) {
if (writeLocal(SYNC_ENABLED_KEY, "true")) console.log("[Sync] Default sync enabled for the existing login.");
}
if (isSyncEnabled()) await syncOnOpen();
};

/* --- リセット --- */
const resetNewtabSettings = async (allDevices) => {
const confirmed = window.confirm(t(allDevices ? "resetAllConfirm" : "resetConfirm"));
if (!confirmed) { console.log("[Settings] SaeTab settings reset cancelled."); return; }

if (allDevices) {
if (!(await canSync())) { console.error("[Sync] All-device reset requires sync."); return; }
try { const store = await ensureStore(); await store.removeItem(SYNC_SETTINGS_KEY); }
catch (error) { console.error("[Sync] Remote settings removal failed:", error); return; }
removeLocal(SETTINGS_SYNCED_AT_KEY);
resetLocalAppearance(0);
} else {
resetLocalAppearance(Date.now());
}

const wallpaperReset = await deleteOnlyWallpaperSettings();
if (!allDevices) await syncSettings("device reset");
console.log(`[Settings] SaeTab reset completed: allDevices=${allDevices}, wallpaper=${wallpaperReset}.`);
};

/* --- 同期のオンオフ --- */
let syncToggleRevision = 0;
const setSyncEnabledFromUI = (on, controls = {}) => {
const enabled = Boolean(on);
const revision = ++syncToggleRevision;
const updateVisibleState = (value) => {
if (controls.syncChoices) refreshChoiceButtons(controls.syncChoices, String(value));
const resetAllButton = controls.dialog?.querySelector("[data-sync-required='true']");
if (resetAllButton) { resetAllButton.hidden = !value; resetAllButton.style.display = value ? "" : "none"; }
};

// Persist and repaint immediately; never wait for authentication or network requests first.
if (!writeLocal(SYNC_ENABLED_KEY, String(enabled))) {
updateVisibleState(isSyncEnabled());
console.error("[Sync] Could not save the sync switch state.");
return;
}
updateVisibleState(enabled);
console.log(`[Sync] Sync switch changed immediately: ${enabled ? "on" : "off"}`);

if (!enabled) return;

(async () => {
const loggedIn = await isLoggedIn();
if (revision !== syncToggleRevision) {
console.log("[Sync] Ignored outdated switch verification.");
return;
}
if (!loggedIn) {
writeLocal(SYNC_ENABLED_KEY, "false");
updateVisibleState(false);
console.log("[Sync] Enabling sync cancelled: login required.");
return;
}
await syncOnOpen();
if (revision === syncToggleRevision) console.log("[Sync] Sync enabled; background synchronization requested.");
})().catch((error) => console.error("[Sync] Enabling sync failed:", error));
};

/* ===== 拡張機能（IndexedDB: SaeTab7Extensions / scripts） ===== */
let extensionDbPromise = null;
const openExtensionDb = () => {
if (extensionDbPromise) return extensionDbPromise;
extensionDbPromise = new Promise((resolve, reject) => {
let request;
try { request = indexedDB.open(EXT_DB_NAME, 1); }
catch (error) { reject(error); return; }
request.onupgradeneeded = (event) => {
const db = event.target.result;
if (!db.objectStoreNames.contains(EXT_STORE)) db.createObjectStore(EXT_STORE, { keyPath: "id" });
};
request.onsuccess = () => {
const db = request.result;
db.onversionchange = () => { db.close(); extensionDbPromise = null; };
resolve(db);
};
request.onerror = () => { extensionDbPromise = null; reject(request.error || new Error("Extension DB open failed")); };
request.onblocked = () => console.error("[Ext] Extension DB open blocked.");
});
return extensionDbPromise;
};
const isValidExtension = (record) => Boolean(
record && typeof record === "object" &&
typeof record.id === "string" && record.id &&
typeof record.name === "string" && record.name.trim() &&
typeof record.code === "string" && record.code &&
(record.encoding === "base122" || record.encoding === "plain")
);
const listExtensions = async () => {
const db = await openExtensionDb();
const records = await new Promise((resolve, reject) => {
const request = db.transaction(EXT_STORE, "readonly").objectStore(EXT_STORE).getAll();
request.onsuccess = () => resolve(request.result || []);
request.onerror = () => reject(request.error);
});
const valid = [];
for (const record of records) {
if (isValidExtension(record)) valid.push(record);
else console.error("[Ext] Skipped invalid record:", record?.id ?? record);
}
return valid.sort((a, b) => a.name.localeCompare(b.name));
};
const listExtensionsSafe = async () => {
try { return await listExtensions(); }
catch (error) { console.error("[Ext] List failed:", error); return []; }
};
const removeExtensionStorage = (id) => {
const prefix = `ext:${id}:`;
try {
for (let i = localStorage.length - 1; i >= 0; i--) {
const key = localStorage.key(i);
if (key && key.startsWith(prefix)) localStorage.removeItem(key);
}
} catch (error) { console.error("[Ext] Storage cleanup failed:", error); }
};
const deleteExtension = async (id) => {
const db = await openExtensionDb();
await new Promise((resolve, reject) => {
const tx = db.transaction(EXT_STORE, "readwrite");
tx.objectStore(EXT_STORE).delete(id);
tx.oncomplete = () => resolve();
tx.onerror = () => reject(tx.error);
tx.onabort = () => reject(tx.error);
});
removeExtensionStorage(id);
console.log(`[Ext] Deleted: ${id}`);
};
let base122LoadPromise = null;
const ensureBase122 = () => {
if (window.base122 && typeof window.base122.decode === "function") return Promise.resolve(window.base122);
if (!BASE122_LIB_URL) return Promise.reject(new Error("BASE122_LIB_URL is not configured."));
if (base122LoadPromise) return base122LoadPromise;
base122LoadPromise = new Promise((resolve, reject) => {
const script = document.createElement("script");
script.src = BASE122_LIB_URL;
script.async = true;
script.addEventListener("load", () => {
if (window.base122 && typeof window.base122.decode === "function") resolve(window.base122);
else reject(new Error("window.base122.decode is missing."));
}, { once: true });
script.addEventListener("error", () => reject(new Error("Base122 library failed to load.")), { once: true });
document.head.appendChild(script);
}).catch((error) => { base122LoadPromise = null; throw error; });
return base122LoadPromise;
};
const decodeExtensionCode = async (record) => {
if (record.encoding === "plain") return record.code;
const lib = await ensureBase122();
const bytes = lib.decode(record.code);
return new TextDecoder().decode(bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes));
};
const createExtensionApi = (record) => {
const prefix = `ext:${record.id}:`;
return {
id: record.id,
name: record.name,
log: (...args) => console.log(`[Ext:${record.name}]`, ...args),
storage: {
get: (key) => { try { return localStorage.getItem(prefix + key); } catch { return null; } },
set: (key, value) => { try { localStorage.setItem(prefix + key, String(value)); return true; } catch { return false; } },
remove: (key) => { try { localStorage.removeItem(prefix + key); } catch {} },
},
};
};
const runExtensions = async () => {
const records = await listExtensionsSafe();
for (const record of records) {
try {
const code = await decodeExtensionCode(record);
const run = new Function("NT", `"use strict";\n${code}`);
run(createExtensionApi(record));
console.log(`[Ext] Started: ${record.name}`);
} catch (error) {
console.error(`[Ext] Failed: ${record.name}`, error);
}
}
};

const setupSettingsControls = () => {
  // 「設定」ボタンを1つに統合。#settingsBtn が無ければ従来の #managementBtn を使う
  const settingsBtn = getEl("#settingsBtn") || getEl("#managementBtn");
  const legacyCustomizeBtn = getEl("#customizeBtn");
  if (legacyCustomizeBtn && legacyCustomizeBtn !== settingsBtn) legacyCustomizeBtn.remove();

  if (!settingsBtn) console.error("[Settings] Required element not found: #settingsBtn");
  else settingsBtn.addEventListener("click", () => { showSettingsDialog("customize").catch((error) => console.error("[Settings] Open failed:", error)); });

  document.addEventListener("keydown", (event) => { if (event.key !== "Escape") return; const dialog = document.querySelector(".newtab-dialog"); if (dialog) { event.preventDefault(); closeNewtabDialog(dialog, "Escape"); } });
  console.log("[Settings] Settings controls initialized.");
};
const getRequiredElement = (selector) => { const el = document.querySelector(selector); if (!el) console.error(`[Shortcut] Required element not found: ${selector}`); return el; };
const createShortcut = (link, iconMap, categoryTitle = "") => {
if (!link || typeof link !== "object" || !link.name || !link.url) {
console.error("[Shortcut] Skipped invalid shortcut link:", link);
return null;
}
const anchor = document.createElement("a");
anchor.className = "main-shortcut-item";
anchor.href = link.url;
anchor.rel = "noopener noreferrer";
anchor.setAttribute("draggable", "false");
anchor.dataset.shortcutName = String(link.name);
anchor.dataset.shortcutCategory = String(categoryTitle || "");
anchor.dataset.shortcutKey = getShortcutKey(link);
anchor.setAttribute("aria-label", categoryTitle ? `${link.name} — ${categoryTitle}` : String(link.name));

const box = document.createElement("div");
box.className = "main-shortcut-box";
const iconContainer = document.createElement("div");
iconContainer.className = "main-shortcut-icon";
if (link.bg) iconContainer.style.background = link.bg;

const iconUrl = link.iconUrl || resolveIconUrl(link.icon, iconMap);
if (iconUrl) {
const img = document.createElement("img");
img.src = iconUrl;
img.alt = "";
img.width = 52;
img.height = 52;
img.loading = "lazy";
img.decoding = "async";
img.addEventListener("error", () => {
console.error(`[Shortcut] Icon failed: ${link.name}`);
img.remove();
}, { once: true });
iconContainer.appendChild(img);
} else {
console.error(`[Shortcut] Icon URL unavailable: ${link.name}`);
}
box.appendChild(iconContainer);
anchor.appendChild(box);
return anchor;
};

const setupShortcutInteractions = (root) => {
if (!root) { console.error("[ShortcutMotion] Root element is missing."); return; }
if (root.__shortcutInteractions) {
root.__shortcutInteractions.reset();
return;
}

const tooltip = document.getElementById("shortcutTooltip");
if (!tooltip) { console.error("[ShortcutMotion] Required element not found: #shortcutTooltip"); return; }

let tooltipName = tooltip.querySelector(".shortcut-tooltip-name");
let tooltipCategory = tooltip.querySelector(".shortcut-tooltip-category");
if (!tooltipName) {
tooltipName = document.createElement("span");
tooltipName.className = "shortcut-tooltip-name";
tooltip.appendChild(tooltipName);
console.log("[ShortcutMotion] Tooltip name node was created.");
}
if (!tooltipCategory) {
tooltipCategory = document.createElement("span");
tooltipCategory.className = "shortcut-tooltip-category";
tooltip.appendChild(tooltipCategory);
console.log("[ShortcutMotion] Tooltip category node was created.");
}

const motionStates = new Map();
let activeAnchor = null;
let frameId = 0;
let gapTimer = 0;
const tooltipTarget = { x: 0, y: 0, opacity: 0 };
const tooltipCurrent = { x: 0, y: 0, opacity: 0 };

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
const lerp = (from, to, amount) => from + (to - from) * amount;
const near = (value, target, epsilon = 0.025) => Math.abs(value - target) <= epsilon;

const requestMotionFrame = () => {
if (frameId) return;
frameId = window.requestAnimationFrame(animateMotion);
};

const getMotionState = (anchor) => {
let state = motionStates.get(anchor);
if (!state) {
const box = anchor.querySelector(".main-shortcut-box");
if (!box) { console.error("[ShortcutMotion] Icon box is missing for:", anchor.dataset.shortcutName || "(unnamed)"); return null; }
state = {
box,
rx: 0, ry: 0, tx: 0, ty: 0, scale: 1,
targetRx: 0, targetRy: 0, targetTx: 0, targetTy: 0, targetScale: 1
};
motionStates.set(anchor, state);
}
return state;
};

const updateTooltipTarget = (anchor) => {
if (!anchor || !root.contains(anchor)) {
console.error("[ShortcutMotion] Cannot position tooltip: shortcut is unavailable.");
return;
}
const box = anchor.querySelector(".main-shortcut-box");
if (!box) { console.error("[ShortcutMotion] Tooltip anchor has no icon box."); return; }

const rect = box.getBoundingClientRect();
const tooltipRect = tooltip.getBoundingClientRect();
const halfWidth = Math.max(tooltipRect.width / 2, 72);
const x = clamp(rect.left + rect.width / 2, halfWidth + 8, window.innerWidth - halfWidth - 8);
const tooltipHeight = tooltipRect.height || 38;
let y = rect.bottom + 8;
if (y + tooltipHeight > window.innerHeight - 8) y = Math.max(8, rect.top - tooltipHeight - 8);

if (tooltipTarget.opacity === 0 && tooltipCurrent.opacity <= 0.01) {
tooltipCurrent.x = x;
tooltipCurrent.y = y;
}
tooltipTarget.x = x;
tooltipTarget.y = y;
tooltipTarget.opacity = 1;
tooltip.style.visibility = "visible";
};

const animateMotion = () => {
frameId = 0;
let needsAnotherFrame = false;

for (const [anchor, state] of motionStates) {
state.rx = lerp(state.rx, state.targetRx, 0.24);
state.ry = lerp(state.ry, state.targetRy, 0.24);
state.tx = lerp(state.tx, state.targetTx, 0.24);
state.ty = lerp(state.ty, state.targetTy, 0.24);
state.scale = lerp(state.scale, state.targetScale, 0.24);

state.box.style.transform =
`rotateX(${state.rx.toFixed(2)}deg) rotateY(${state.ry.toFixed(2)}deg) ` +
`translate3d(${state.tx.toFixed(2)}px, ${state.ty.toFixed(2)}px, 0) scale(${state.scale.toFixed(3)})`;

const settled = near(state.rx, state.targetRx) && near(state.ry, state.targetRy) &&
near(state.tx, state.targetTx) && near(state.ty, state.targetTy) &&
near(state.scale, state.targetScale, 0.002);

if (settled) {
state.rx = state.targetRx;
state.ry = state.targetRy;
state.tx = state.targetTx;
state.ty = state.targetTy;
state.scale = state.targetScale;
if (state.targetScale === 1 && state.targetRx === 0 && state.targetRy === 0 &&
state.targetTx === 0 && state.targetTy === 0) {
state.box.style.transform = "";
motionStates.delete(anchor);
}
} else {
needsAnotherFrame = true;
}
}

tooltipCurrent.x = lerp(tooltipCurrent.x, tooltipTarget.x, 0.24);
tooltipCurrent.y = lerp(tooltipCurrent.y, tooltipTarget.y, 0.24);
tooltipCurrent.opacity = lerp(tooltipCurrent.opacity, tooltipTarget.opacity, 0.24);
tooltip.style.transform =
`translate3d(${tooltipCurrent.x.toFixed(2)}px, ${tooltipCurrent.y.toFixed(2)}px, 0) ` +
`translateX(-50%) scale(${(0.96 + tooltipCurrent.opacity * 0.04).toFixed(3)})`;
tooltip.style.opacity = String(tooltipCurrent.opacity);

if (near(tooltipCurrent.x, tooltipTarget.x) && near(tooltipCurrent.y, tooltipTarget.y) &&
near(tooltipCurrent.opacity, tooltipTarget.opacity, 0.002)) {
tooltipCurrent.x = tooltipTarget.x;
tooltipCurrent.y = tooltipTarget.y;
tooltipCurrent.opacity = tooltipTarget.opacity;
if (tooltipTarget.opacity === 0) tooltip.style.visibility = "hidden";
} else {
needsAnotherFrame = true;
}

if (needsAnotherFrame) requestMotionFrame();
};

const resetActive = () => {
window.clearTimeout(gapTimer);
gapTimer = 0;
activeAnchor = null;
for (const state of motionStates.values()) {
state.targetRx = 0;
state.targetRy = 0;
state.targetTx = 0;
state.targetTy = 0;
state.targetScale = 1;
}
tooltipTarget.opacity = 0;
requestMotionFrame();
};

const activateShortcut = (anchor, pointerEvent = null) => {
if (!anchor || !root.contains(anchor)) return;
if (activeAnchor !== anchor) {
if (activeAnchor) {
const previousState = motionStates.get(activeAnchor);
if (previousState) {
previousState.targetRx = 0;
previousState.targetRy = 0;
previousState.targetTx = 0;
previousState.targetTy = 0;
previousState.targetScale = 1;
}
}
activeAnchor = anchor;
tooltipName.textContent = anchor.dataset.shortcutName || "";
tooltipCategory.textContent = anchor.dataset.shortcutCategory || "";
updateTooltipTarget(anchor);
}

const state = getMotionState(anchor);
if (!state) return;
if (pointerEvent && pointerEvent.pointerType !== "touch") {
const rect = state.box.getBoundingClientRect();
const x = clamp(((pointerEvent.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1, -1, 1);
const y = clamp(((pointerEvent.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1, -1, 1);
state.targetRx = -y * 15;
state.targetRy = x * 15;
state.targetTx = x * 10;
state.targetTy = y * 10;
state.targetScale = 1.1;
} else {
state.targetRx = 0;
state.targetRy = 0;
state.targetTx = 0;
state.targetTy = 0;
state.targetScale = 1.045;
}
requestMotionFrame();
};

const onPointerMove = (event) => {
if (event.pointerType === "touch") return;
if (root.__shortcutDragActive) return;
const target = event.target instanceof Element ? event.target : null;
const anchor = target?.closest(".main-shortcut-item");
if (!anchor || !root.contains(anchor)) {
if (activeAnchor && !gapTimer) {
gapTimer = window.setTimeout(() => resetActive(), 110);
}
return;
}
window.clearTimeout(gapTimer);
gapTimer = 0;
activateShortcut(anchor, event);
};
const onFocusIn = (event) => {
const target = event.target instanceof Element ? event.target : null;
const anchor = target?.closest(".main-shortcut-item");
if (anchor && root.contains(anchor)) activateShortcut(anchor);
};
const onFocusOut = (event) => {
const nextTarget = event.relatedTarget instanceof Element ? event.relatedTarget : null;
if (!nextTarget?.closest(".main-shortcut-item")) resetActive();
};

root.addEventListener("pointermove", onPointerMove, { passive: true });
root.addEventListener("pointerleave", resetActive, { passive: true });
root.addEventListener("pointercancel", resetActive, { passive: true });
root.addEventListener("focusin", onFocusIn);
root.addEventListener("focusout", onFocusOut);

const onViewportChange = () => {
if (activeAnchor && tooltipTarget.opacity > 0) {
updateTooltipTarget(activeAnchor);
requestMotionFrame();
}
};
window.addEventListener("scroll", onViewportChange, { passive: true, capture: true });
window.addEventListener("resize", onViewportChange, { passive: true });
document.addEventListener("visibilitychange", () => {
if (document.hidden) resetActive();
});

root.__shortcutInteractions = {
reset: resetActive,
refreshTooltip: () => {
if (!activeAnchor || tooltipTarget.opacity <= 0 || !root.contains(activeAnchor)) return;
updateTooltipTarget(activeAnchor);
requestMotionFrame();
}
};
console.log("[ShortcutMotion] Shared tooltip and JS-driven 3D interaction initialized.");
};

/* ===== ショートカットの右クリック／長押しで非表示ポップアップ ===== */
let hidePopupEl = null;
let hidePopupKey = null;

const closeShortcutHidePopup = () => {
  if (hidePopupEl) hidePopupEl.style.display = "none";
  hidePopupKey = null;
};

const ensureShortcutHidePopup = () => {
  if (hidePopupEl) return hidePopupEl;
  const el = document.createElement("div");
  el.id = "shortcutHidePopup";
  el.className = "shortcut-hide-popup";
  el.setAttribute("role", "menu");
  el.style.display = "none";

  const label = document.createElement("div");
  label.className = "shortcut-hide-popup-name";

  const hideButton = document.createElement("button");
  hideButton.type = "button";
  hideButton.className = "shortcut-hide-popup-action";
  hideButton.textContent = t("hideShortcut");
  hideButton.addEventListener("click", () => {
    const key = hidePopupKey;
    closeShortcutHidePopup();
    if (key) setShortcutHidden(key, true).catch(err => console.error("[Settings] Hide shortcut failed:", err));
  });

  el.append(label, hideButton);
  document.body.appendChild(el);
  hidePopupEl = el;
  return el;
};

const openShortcutHidePopup = (anchor, x, y) => {
  if (!anchor?.dataset.shortcutKey) { console.error("[ShortcutHide] Shortcut key missing."); return; }
  const el = ensureShortcutHidePopup();
  el.querySelector(".shortcut-hide-popup-name").textContent = anchor.dataset.shortcutName || "";
  hidePopupKey = anchor.dataset.shortcutKey;
  el.style.display = "block";

  const rect = el.getBoundingClientRect();
  const left = Math.min(Math.max(x, 8), window.innerWidth - rect.width - 8);
  const top = y + rect.height > window.innerHeight - 8 ? Math.max(8, y - rect.height) : y;
  el.style.left = `${left}px`;
  el.style.top = `${top}px`;
};

const setupShortcutHideGesture = (root) => {
  if (!root || root.__shortcutHideGestureBound) return;
  root.__shortcutHideGestureBound = true;

  let pressTimer = 0;
  let pressState = null;
  let suppressClick = false;
  let dragState = null;
  let dragFrame = 0;

  const cancelPress = () => {
    if (pressTimer) { clearTimeout(pressTimer); pressTimer = 0; }
    pressState = null;
  };
  const findAnchor = (target) => {
    const el = target instanceof Element ? target.closest(".main-shortcut-item") : null;
    return el && root.contains(el) ? el : null;
  };
  const getReorderItems = () => root.__shortcutReorder?.getItems?.() || [];
  const layoutShortcuts = () => {
    if (typeof root.__shortcutReorder?.layout === "function") root.__shortcutReorder.layout({ requestAds: false });
  };
  const getCurrentKeys = () => getReorderItems().map((item) => item.dataset.shortcutKey || "");

  const updateGhostPosition = (clientX, clientY) => {
    const state = dragState;
    if (!state?.ghost) return;
    const left = clientX + (state.offsetX || 0) - 32;
    const top = clientY + (state.offsetY || 0) - 40;
    state.ghost.style.left = `${left}px`;
    state.ghost.style.top = `${top}px`;
  };

  const reorderAtPoint = (clientX, clientY) => {
    const state = dragState;
    if (!state?.active) return;
    const under = document.elementFromPoint(clientX, clientY);
    const target = under instanceof Element ? under.closest(".main-shortcut-item") : null;
    if (!target || target === state.anchor || !root.contains(target)) return;
    const items = getReorderItems();
    const from = items.indexOf(state.anchor);
    const to = items.indexOf(target);
    if (from < 0 || to < 0 || from === to) return;
    items.splice(from, 1);
    items.splice(to, 0, state.anchor);
    layoutShortcuts();
    console.log(`[ShortcutOrder] Preview move: ${state.anchor.dataset.shortcutName || "item"} ${from} -> ${to}`);
  };

  const stopAutoScroll = () => {
    if (dragFrame) { cancelAnimationFrame(dragFrame); dragFrame = 0; }
  };
  const startAutoScroll = () => {
    if (dragFrame) return;
    const step = () => {
      dragFrame = 0;
      if (!dragState?.active) return;
      const y = dragState.lastY;
      const edge = 72;
      let delta = 0;
      if (y < edge) delta = -Math.ceil((edge - y) / 6);
      else if (y > window.innerHeight - edge) delta = Math.ceil((y - (window.innerHeight - edge)) / 6);
      if (delta === 0) return;
      window.scrollBy(0, delta);
      reorderAtPoint(dragState.lastX, dragState.lastY);
      dragFrame = requestAnimationFrame(step);
    };
    dragFrame = requestAnimationFrame(step);
  };

  const beginDrag = (event) => {
    const state = dragState;
    if (!state || state.active) return;
    const anchor = state.anchor;
    state.active = true;
    const box = anchor.querySelector(".main-shortcut-box");
    const rect = (box || anchor).getBoundingClientRect();
    anchor.classList.add("is-dragging", "is-drag-source");
    root.classList.add("is-reordering");
    document.body.classList.add("shortcut-reordering");
    closeShortcutHidePopup();
    root.__shortcutInteractions?.reset?.();

    const ghost = anchor.cloneNode(true);
    ghost.classList.remove("is-drag-ready", "is-dragging", "is-drag-source");
    ghost.classList.add("shortcut-drag-ghost");
    ghost.removeAttribute("href");
    ghost.removeAttribute("aria-label");
    ghost.setAttribute("aria-hidden", "true");
    ghost.setAttribute("draggable", "false");
    ghost.style.left = `${rect.left + rect.width / 2 - 32}px`;
    ghost.style.top = `${rect.top + rect.height / 2 - 40}px`;
    ghost.style.width = "64px";
    ghost.style.height = "80px";
    document.body.appendChild(ghost);
    state.ghost = ghost;
    state.offsetX = rect.left + rect.width / 2 - state.startX;
    state.offsetY = rect.top + rect.height / 2 - state.startY;
    updateGhostPosition(event.clientX, event.clientY);
    console.log(`[ShortcutOrder] Drag started: ${anchor.dataset.shortcutName || anchor.dataset.shortcutKey || "item"}`);
  };

  const endDragState = (commit) => {
    const state = dragState;
    if (!state) return;
    dragState = null;
    stopAutoScroll();
    window.removeEventListener("pointermove", onDragMove, true);
    window.removeEventListener("pointerup", onDragEnd, true);
    window.removeEventListener("pointercancel", onDragCancel, true);
    if (state.ghost) state.ghost.remove();
    state.anchor.classList.remove("is-drag-ready", "is-dragging", "is-drag-source");
    root.classList.remove("is-reordering");
    root.__shortcutDragActive = false;
    document.body.classList.remove("shortcut-reordering");
    if (commit === false) {
      const items = getReorderItems();
      if (Array.isArray(state.originalItems)) {
        items.length = 0;
        items.push(...state.originalItems);
      }
      layoutShortcuts();
    } else if (commit === true) {
      saveShortcutOrder(getCurrentKeys());
      layoutShortcuts();
    }
    root.__shortcutInteractions?.reset?.();
  };

  const onDragMove = (event) => {
    const state = dragState;
    if (!state) return;
    if (state.pointerId !== undefined && event.pointerId !== undefined && state.pointerId !== event.pointerId) return;
    state.lastX = event.clientX;
    state.lastY = event.clientY;
    if (!state.active) {
      const dist = Math.hypot(event.clientX - state.startX, event.clientY - state.startY);
      if (dist < DRAG_START_MOVE_PX) return;
      beginDrag(event);
    }
    updateGhostPosition(event.clientX, event.clientY);
    reorderAtPoint(event.clientX, event.clientY);
    const edge = 72;
    if (event.clientY < edge || event.clientY > window.innerHeight - edge) startAutoScroll();
  };

  const onDragEnd = (event) => {
    const state = dragState;
    if (!state) return;
    if (event && state.pointerId !== undefined && event.pointerId !== undefined && state.pointerId !== event.pointerId) return;
    if (event) { state.lastX = event.clientX; state.lastY = event.clientY; }
    if (!state.active) {
      // 長押しして動かさずに離した場合は、従来どおり非表示ポップアップを開く
      const anchor = state.anchor;
      const x = state.startX;
      const y = state.startY;
      endDragState(null);
      openShortcutHidePopup(anchor, x, y);
      console.log(`[ShortcutHide] Long-press popup opened: ${anchor.dataset.shortcutName || anchor.dataset.shortcutKey || "item"}`);
      return;
    }
    reorderAtPoint(state.lastX, state.lastY);
    const name = state.anchor.dataset.shortcutName || state.anchor.dataset.shortcutKey || "item";
    endDragState(true);
    suppressClick = true;
    console.log(`[ShortcutOrder] Dropped: ${name} -> ${getCurrentKeys().length} item(s) saved.`);
  };

  const onDragCancel = (event) => {
    const state = dragState;
    if (!state) return;
    if (event && state.pointerId !== undefined && event.pointerId !== undefined && state.pointerId !== event.pointerId) return;
    const wasActive = state.active;
    endDragState(wasActive ? false : null);
    console.log(`[ShortcutOrder] Drag cancelled (active=${wasActive}).`);
  };

  const startDragReady = (state) => {
    if (dragState) return;
    root.__shortcutInteractions?.reset?.();
    root.__shortcutDragActive = true;
    suppressClick = true; // 長押し後のリンク遷移を防ぐ
    state.anchor.classList.add("is-drag-ready");
    dragState = {
      anchor: state.anchor,
      ghost: null,
      pointerId: state.pointerId,
      startX: state.x,
      startY: state.y,
      lastX: state.x,
      lastY: state.y,
      active: false,
      originalItems: [...getReorderItems()]
    };
    window.addEventListener("pointermove", onDragMove, true);
    window.addEventListener("pointerup", onDragEnd, true);
    window.addEventListener("pointercancel", onDragCancel, true);
    console.log(`[ShortcutOrder] Long-press ready: ${state.anchor.dataset.shortcutName || state.anchor.dataset.shortcutKey || "item"}`);
  };

  // 右クリック
  root.addEventListener("contextmenu", (event) => {
    const anchor = findAnchor(event.target);
    if (!anchor) return;
    event.preventDefault();
    if (dragState) return;
    cancelPress();
    openShortcutHidePopup(anchor, event.clientX, event.clientY);
  });

  // 長押し（マウス・タッチ・ペン）で並び替え準備。動かせばドラッグ、動かさず離せば非表示ポップアップ
  root.addEventListener("pointerdown", (event) => {
    suppressClick = false;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (dragState) return;
    const anchor = findAnchor(event.target);
    if (!anchor) return;
    cancelPress();
    closeShortcutHidePopup();
    pressState = { x: event.clientX, y: event.clientY, anchor, pointerId: event.pointerId, pointerType: event.pointerType };
    pressTimer = window.setTimeout(() => {
      pressTimer = 0;
      if (!pressState) return;
      const state = pressState;
      pressState = null;
      startDragReady(state);
      if (state.pointerType !== "mouse" && typeof navigator.vibrate === "function") {
        try { navigator.vibrate(8); } catch (error) { console.log("[ShortcutOrder] Vibration unavailable."); }
      }
    }, DRAG_LONG_PRESS_MS);
  }, { passive: true });

  root.addEventListener("pointermove", (event) => {
    if (!pressState) return;
    const dx = event.clientX - pressState.x;
    const dy = event.clientY - pressState.y;
    if (Math.hypot(dx, dy) > LONG_PRESS_MOVE_PX) cancelPress();
  }, { passive: true });
  ["pointerup", "pointercancel", "pointerleave"].forEach(type => root.addEventListener(type, cancelPress, { passive: true }));

  // タッチで長押し後にスクロールが始まらないようにする
  root.addEventListener("touchmove", (event) => {
    if (!dragState) return;
    if (!dragState.active) {
      const touch = event.touches?.[0];
      if (!touch) return;
      if (Math.hypot(touch.clientX - dragState.startX, touch.clientY - dragState.startY) < DRAG_START_MOVE_PX) return;
    }
    if (event.cancelable) event.preventDefault();
  }, { passive: false });

  // ネイティブのリンクドラッグを抑止
  root.addEventListener("dragstart", (event) => {
    if (findAnchor(event.target)) event.preventDefault();
  });

  root.addEventListener("click", (event) => {
    if (!suppressClick) return;
    suppressClick = false;
    event.preventDefault();
    event.stopPropagation();
  }, true);

  // ポップアップを閉じる処理（一度だけ登録）
  document.addEventListener("pointerdown", (event) => {
    if (!hidePopupEl || hidePopupEl.style.display === "none") return;
    if (!hidePopupEl.contains(event.target)) closeShortcutHidePopup();
  }, { passive: true });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeShortcutHidePopup();
  });
  window.addEventListener("scroll", closeShortcutHidePopup, { passive: true, capture: true });
  window.addEventListener("resize", closeShortcutHidePopup, { passive: true });

  console.log("[ShortcutHide] Right-click / long-press hide gesture initialized.");
};
const ADSENSE_SCRIPT_SRC = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6151036058675874";
const ADSENSE_CLIENT = "ca-pub-6151036058675874";
const ADSENSE_SLOT = "6909508295";
let adsenseScriptPromise = null;
const ensureAdsenseScript = () => {
if (!document.head) { console.error("[ShortcutAd] document.head not found."); return Promise.resolve(false); }
if (adsenseScriptPromise) return adsenseScriptPromise;
const existing = document.querySelector('script[src^="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]');
if (existing) {
console.log("[ShortcutAd] AdSense script already exists.");
if (window.adsbygoogle) { adsenseScriptPromise = Promise.resolve(true); return adsenseScriptPromise; }
adsenseScriptPromise = new Promise((resolve) => {
let settled = false;
const finish = (success) => { if (settled) return; settled = true; existing.removeEventListener("load", onLoad); existing.removeEventListener("error", onError); if (success) console.log("[ShortcutAd] Existing AdSense script loaded."); else console.error("[ShortcutAd] Existing AdSense script failed to load."); resolve(success); };
const onLoad = () => finish(true);
const onError = (event) => { console.error("[ShortcutAd] Existing AdSense script load error:", event); finish(false); };
existing.addEventListener("load", onLoad, { once: true });
existing.addEventListener("error", onError, { once: true });
window.setTimeout(() => { if (window.adsbygoogle) finish(true); else finish(false); }, 0);
});
return adsenseScriptPromise;
}
const script = document.createElement("script");
script.async = true;
script.src = ADSENSE_SCRIPT_SRC;
script.crossOrigin = "anonymous";
adsenseScriptPromise = new Promise((resolve) => {
script.addEventListener("load", () => { console.log("[ShortcutAd] AdSense script loaded."); resolve(true); }, { once: true });
script.addEventListener("error", (event) => { console.error("[ShortcutAd] AdSense script failed to load.", event); resolve(false); }, { once: true });
document.head.appendChild(script);
console.log("[ShortcutAd] AdSense script appended.");
});
return adsenseScriptPromise;
};
const createShortcutAd = () => {
  const wrapper = document.createElement("div");
  wrapper.className = "main-shortcut-ad";
  wrapper.style.cssText = "width:100%;display:flex;justify-content:center;";

  const ad = document.createElement("ins");
  ad.className = "adsbygoogle";
  ad.style.display = "block";
  ad.dataset.adClient = ADSENSE_CLIENT;
  ad.dataset.adSlot = ADSENSE_SLOT;
  ad.dataset.adFormat = "horizontal";
  ad.dataset.fullWidthResponsive = "true";
  wrapper.appendChild(ad);
  console.log(`[ShortcutAd] Ad slot created: ${ADSENSE_SLOT}`);
  return wrapper;
};
const requestShortcutAds = async (root) => {
if (!root) { console.error("[ShortcutAd] Root element is missing."); return; }
const ads = Array.from(root.querySelectorAll(".main-shortcut-ad ins.adsbygoogle"));
if (ads.length === 0) { console.error("[ShortcutAd] No ad slots found in rendered DOM."); return; }
const scriptReady = await ensureAdsenseScript();
if (!scriptReady) { console.error("[ShortcutAd] AdSense script is not ready."); return; }
window.adsbygoogle = window.adsbygoogle || [];
let requestedCount = 0;
for (const ad of ads) {
if (!ad) { console.error("[ShortcutAd] Ad element is missing."); continue; }
if (ad.dataset.shortcutAdRequested === "true") { console.log("[ShortcutAd] Ad already requested; skipped."); continue; }
if (ad.getAttribute("data-adsbygoogle-status")) { ad.dataset.shortcutAdRequested = "true"; console.log("[ShortcutAd] Ad already initialized by AdSense; skipped."); continue; }
try {
window.adsbygoogle.push({});
ad.dataset.shortcutAdRequested = "true";
requestedCount += 1;
console.log(`[ShortcutAd] Ad requested successfully: slot=${ADSENSE_SLOT}`);
} catch (error) { console.error("[ShortcutAd] Ad request failed.", error, ad); }
}
console.log(`[ShortcutAd] Ad request processing completed: ${requestedCount}/${ads.length}`);
};

const renderShortcuts = (iconMap) => {
  const root = getRequiredElement("#mainShortcuts");
  if (!root) return;
  if (root.__shortcutInteractions?.reset) root.__shortcutInteractions.reset();
  root.__shortcutRowLayout?.destroy?.();
  root.replaceChildren();

  const section = document.createElement("section");
  section.className = "main-shortcut-category";
  section.setAttribute("aria-label", t("shortcut"));
  const links = document.createElement("div");
  links.className = "main-shortcut-links";

  let renderedShortcutCount = 0;
  let skippedCategoryCount = 0;
  const shortcutItems = [];
  let rowResizeHandler = null;

  for (const category of getShortcutCategories()) {
    if (!category || !Array.isArray(category.links)) {
      console.error("[Shortcut] Skipped invalid category.");
      skippedCategoryCount += 1;
      continue;
    }
    const categoryTitle = String(category.title || "");
    for (const link of category.links) {
      const shortcut = createShortcut(link, iconMap, categoryTitle);
      if (!shortcut) continue;
      shortcutItems.push(shortcut);
      renderedShortcutCount += 1;
    }
  }
  // 保存済みのカスタム並び順を適用する（未登録のキーは既定の並びのまま末尾へ）
  const orderedShortcutItems = applyShortcutOrder(shortcutItems);
  shortcutItems.length = 0;
  shortcutItems.push(...orderedShortcutItems);
  const shortcutAdEl = createShortcutAd();
// 行の個数は「通常 → 1つ減らす → 通常 → 1つ減らす…」を繰り返す
// 各行の中では、奇数番号と偶数番号のうち少ない方を先頭にする（同数なら行ごとに交互）
const buildOddEvenRows = (items, maxPerRow) => {
  const reducedPerRow = Math.max(1, maxPerRow - 1);
  const rows = [];
  let cursor = 0;
  let rowIndex = 0;

  while (cursor < items.length) {
    const isNormalRow = rowIndex % 2 === 0;
    const size = isNormalRow ? maxPerRow : reducedPerRow;
    const count = Math.min(size, items.length - cursor);

    const chunk = items.slice(cursor, cursor + count).map((item, i) => ({ item, number: cursor + i + 1 }));
    const odd = chunk.filter((c) => c.number % 2 === 1).map((c) => c.item);
    const even = chunk.filter((c) => c.number % 2 === 0).map((c) => c.item);

    const oddFirst = odd.length !== even.length
      ? odd.length < even.length
      : rowIndex % 2 === 1;

    rows.push(oddFirst ? [...odd, ...even] : [...even, ...odd]);

    cursor += count;
    rowIndex += 1;
  }
  return rows;
};
const renderShortcutRows = ({ requestAds = true } = {}) => {
  if (!links.isConnected) {
    console.error("[ShortcutLayout] Cannot calculate rows: shortcut list is not connected.");
    return;
  }

  const itemWidth = 64;
  const availableWidth = Math.max(links.clientWidth || root.clientWidth || window.innerWidth, itemWidth);
  const maxPerRow = Math.max(1, Math.floor(availableWidth / itemWidth));
  const rows = buildOddEvenRows(shortcutItems, maxPerRow);
  const nextFragment = document.createDocumentFragment();

  rows.forEach((ordered, rowIndex) => {
    const row = document.createElement("div");
    row.className = "main-shortcut-row";
    row.dataset.rowIndex = String(rowIndex);
    row.style.setProperty("display", "flex", "important");
    row.style.setProperty("flex-wrap", "nowrap", "important");
    row.style.setProperty("justify-content", "center", "important");
    row.style.setProperty("width", "100%", "important");
    row.append(...ordered);
    nextFragment.appendChild(row);
  });

  // 広告は一番下に1つだけ
  nextFragment.appendChild(shortcutAdEl);

  links.replaceChildren(nextFragment);

  if (requestAds) {
    rows.forEach((ordered, rowIndex) => {
      const names = ordered.map((el) => el.dataset.shortcutName).join(" | ");
      console.log(`[ShortcutLayout] row ${rowIndex + 1} (${ordered.length}件): ${names}`);
    });
    requestShortcutAds(root).catch((error) => console.error("[ShortcutAd] Ad request processing failed:", error));
  }
};

  section.appendChild(links);
  root.appendChild(section);
  root.__shortcutReorder = {
    getItems: () => shortcutItems,
    layout: (options) => renderShortcutRows(options || { requestAds: false })
  };
  renderShortcutRows();

  if (root.__shortcutRowLayout?.destroy) root.__shortcutRowLayout.destroy();
  let lastRowWidth = links.clientWidth;
  rowResizeHandler = () => {
    const nextWidth = links.clientWidth;
    if (nextWidth <= 0 || Math.abs(nextWidth - lastRowWidth) < 1) return;
    lastRowWidth = nextWidth;
    renderShortcutRows();
  };
  window.addEventListener("resize", rowResizeHandler, { passive: true });
  root.__shortcutRowLayout = {
    refresh: () => renderShortcutRows({ requestAds: false }),
    destroy: () => {
      if (rowResizeHandler) window.removeEventListener("resize", rowResizeHandler);
      rowResizeHandler = null;
      if (root.__shortcutRowLayout) delete root.__shortcutRowLayout;
      console.log("[ShortcutLayout] Row layout controller destroyed.");
    }
  };

  setupShortcutInteractions(root);
  setupShortcutHideGesture(root);
  console.log(`[Shortcut] Rendered ${renderedShortcutCount} shortcut(s) in JS-managed rows; skipped ${skippedCategoryCount} invalid category(ies).`);
};
const setupSearchAndHistory = () => {
const searchBox = getEl("#searchBox");
const searchButton = getEl("#searchButton");
const clearHistoryBtn = getEl("#clearHistory");
const appSearchBtn = getEl("#appSearchBtn");
if (!searchBox) console.error("[Search] Required element not found: #searchBox");
if (!searchButton) console.error("[Search] Required element not found: #searchButton");
if (!clearHistoryBtn) console.error("[Search] Required element not found: #clearHistory");
if (!appSearchBtn) console.error("[Search] Required element not found: #appSearchBtn");
appSearchIconMap = window._iconMap || new Map();
console.log(`[Search] Icon map ready: ${appSearchIconMap.size} item(s).`);
if (!searchBox) return;
searchBox.addEventListener("keydown", (e) => {
const dropdown = getEl("#appSearchDropdown");
const mainDropdown = getEl(`#${MAIN_SUGGESTION_ID}`);
const isAtMode = searchBox.value.trimStart().startsWith("@");
if (isAtMode) {
if (e.key === "Tab") { e.preventDefault(); const atValue = searchBox.value.trim(); const appQuery = atValue.slice(1).trim(); const matches = APP_SEARCH_DATA.filter(app => app.name.toLowerCase().startsWith(appQuery.toLowerCase())); if (matches.length > 0) { searchBox.value = `@${matches[0].name} `; searchBox.focus(); hideAppSearchDropdown(); hideMainSuggestions("@ Tab completed"); console.log(`[AppSearch] Tab completed: ${searchBox.value}`); } else console.log("[AppSearch] Tab: no matching app."); return; }
if (e.key === "Enter") { e.preventDefault(); hideMainSuggestions("@ Enter"); performAppSearch(); return; }
if (e.key === "Escape") { e.preventDefault(); hideAppSearchDropdown(); hideMainSuggestions("Escape in @ mode"); hideIntelBox(); console.log("[AppSearch] Escape closed suggestions."); return; }
return;
}
hideAppSearchDropdown();
if (e.key === "Tab") { if (mainSuggestionItems.length > 0) { e.preventDefault(); applyMainSuggestion(0, "tab"); } else console.log("[MainSuggestion] Tab: no visible candidate."); return; }
if (e.key === "Enter") { const top = mainSuggestionItems[0]; if (top?.action === "open" && top.url) { e.preventDefault(); applyMainSuggestion(0, "enter"); return; } e.preventDefault(); const value = searchBox.value.trim(); if (!value) { console.log("[Search] Enter ignored: empty query."); return; } performSearch(value); return; }
if (e.key === "Escape") { if ((mainDropdown && mainDropdown.style.display !== "none") || (getEl("#intelBox")?.classList.contains("visible"))) { e.preventDefault(); hideMainSuggestions("Escape"); hideIntelBox(); console.log("[MainSuggestion] Escape closed suggestions."); } return; }
});
searchBox.addEventListener("input", () => { const value = searchBox.value; const trimmed = value.trim(); if (trimmed.startsWith("@")) { hideMainSuggestions("@ mode active"); filterAppDropdown(); console.log(`[Search] @ mode: ${value}`); return; } hideAppSearchDropdown(); scheduleMainSuggestions(trimmed); hideIntelBox(); console.log(`[Search] Normal input: ${trimmed}`); });
searchBox.addEventListener("focus", () => { const trimmed = searchBox.value.trim(); if (trimmed.startsWith("@")) { filterAppDropdown(); hideMainSuggestions("@ focus"); } else if (trimmed) scheduleMainSuggestions(trimmed); console.log(`[Search] Focus: ${trimmed}`); });
searchBox.addEventListener("blur", () => { console.log("[Search] Blur: suggestions remain available."); });
const dropdownEl = getEl("#appSearchDropdown");
if (dropdownEl) dropdownEl.addEventListener("mousedown", (e) => e.preventDefault());
if (dropdownEl) dropdownEl.addEventListener("click", (e) => {
  const item = e.target.closest(".app-search-item");
  if (!item || !dropdownEl.contains(item)) return;
  const app = APP_SEARCH_DATA.find(a => a.name === item.dataset.name);
  completeAppName(app);
});
else console.error("[Search] Required element not found: #appSearchDropdown");
const mainDropdown = ensureMainSuggestionDropdown();
if (mainDropdown) mainDropdown.addEventListener("click", (e) => {
  const button = e.target.closest(".app-search-item");
  if (!button || !mainDropdown.contains(button)) return;
  const index = Number(button.dataset.index);
  const item = mainSuggestionItems[index];
  if (!Number.isInteger(index) || !item) { console.error("[MainSuggestion] Invalid candidate index."); return; }

  if (item.type === "google") {
    hideMainSuggestions("google candidate click");
    console.log(`[MainSuggestion] Searching Google: ${item.value}`);
    performSearch(item.value);
    return;
  }
  if (item.type === "app" && item.url) {
    hideMainSuggestions("app candidate click");
    updateHistory(item.label);
    console.log(`[MainSuggestion] Opening app: ${item.label}`);
    window.location.href = item.url;
    return;
  }
  applyMainSuggestion(index, "click"); // 計算結果は入力欄へ挿入
});
if (searchButton) searchButton.addEventListener("click", () => { const val = searchBox.value.trim(); if (!val) { console.log("[Search] Button ignored: empty query."); return; } if (val.startsWith("@")) performAppSearch(); else { const top = mainSuggestionItems[0]; if (top?.action === "open" && top.url) applyMainSuggestion(0, "enter"); else performSearch(val); } });
if (clearHistoryBtn) clearHistoryBtn.addEventListener("click", showHistoryDialog);
if (appSearchBtn) appSearchBtn.addEventListener("click", () => { hideMainSuggestions("manual app-search activation"); handleAppSearchClick(); console.log("[AppSearch] App-search button clicked."); });
document.addEventListener("click", (e) => { const dropdown = getEl("#appSearchDropdown"); const appBtn = getEl("#appSearchBtn"); const mainDropdown = getEl(`#${MAIN_SUGGESTION_ID}`); if (dropdown && !dropdown.contains(e.target) && appBtn && !appBtn.contains(e.target) && e.target !== searchBox && !e.target.closest(".app-search-item")) console.log("[AppSearch] Outside click ignored; suggestions remain visible."); if (mainDropdown && !mainDropdown.contains(e.target) && e.target !== searchBox) console.log("[MainSuggestion] Outside click ignored; suggestions remain visible."); });
console.log("[Search] Search handlers initialized.");
};
/* ===== 検索ボックス左の3ボタン：ホバー／フォーカスで役割をプレースホルダー表示 ===== */
const setupRolePlaceholder = () => {
  const NS = "[SearchBox]";
  const ROLE_BUTTON_SELECTOR = ".app-search-buttons .search-btn";
  const searchBox = document.getElementById("searchBox");
  if (!searchBox) { console.error(`${NS} Required element not found: #searchBox`); return; }
  const roleButtonGroup = document.querySelector(".app-search-buttons");
  if (!roleButtonGroup) { console.error(`${NS} Required element not found: .app-search-buttons`); return; }
  if (roleButtonGroup.dataset.rolePlaceholderBound === "true") return;
  roleButtonGroup.dataset.rolePlaceholderBound = "true";

  let hoveredRoleButton = null;
  let focusedRoleButton = null;

  /* アクセス後3秒は「検索単語を入力」、その後はヒントを順番に表示（バッテリー低下時は先頭に追加） */
  const pageStartRaw = Number(window.__saetabPageStart);
  const pageStart = Number.isFinite(pageStartRaw) && pageStartRaw > 0 ? pageStartRaw : Date.now();
  let hintIndex = 0;
  let hintsStarted = false;
  let hintIntervalId = 0;
  let introTimeoutId = 0;
  let batteryHintText = "";

  /* ===== プレースホルダーのタイプライター風切替（消去 30ms/文字 → 入力 50ms/文字） ===== */
  const prefersReducedMotion = () => {
    try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (error) { return false; }
  };
  let typewriterTimerId = 0;
  let typewriterGeneration = 0;
  let typewriterTarget = null;
  const cancelTypewriter = () => {
    typewriterGeneration += 1;
    typewriterTarget = null;
    if (typewriterTimerId) { window.clearTimeout(typewriterTimerId); typewriterTimerId = 0; }
  };
  const applyPlaceholder = (targetText) => {
    const box = document.getElementById("searchBox");
    if (!box) { console.error(`${NS} Required element not found: #searchBox`); return; }
    const target = String(targetText ?? "");
    // 入力中はプレースホルダーを動かして邪魔しない
    if (box.value !== "") { cancelTypewriter(); return; }
    // 同じ文字列へアニメーション中なら途中でやり直さない
    if (typewriterTimerId && typewriterTarget === target) return;
    cancelTypewriter();
    const current = box.placeholder || "";
    if (current === target) return;
    if (prefersReducedMotion()) { box.placeholder = target; return; }
    typewriterTarget = target;
    const generation = typewriterGeneration;
    let text = current;
    const startTyping = () => {
      if (generation !== typewriterGeneration) return;
      if (target.length === 0) { box.placeholder = ""; typewriterTimerId = 0; return; }
      let index = 0;
      const addChar = () => {
        if (generation !== typewriterGeneration) return;
        index += 1;
        box.placeholder = target.slice(0, index);
        if (index < target.length) typewriterTimerId = window.setTimeout(addChar, PLACEHOLDER_TYPE_ADD_MS);
        else typewriterTimerId = 0;
      };
      typewriterTimerId = window.setTimeout(addChar, PLACEHOLDER_TYPE_ADD_MS);
    };
    const removeChar = () => {
      if (generation !== typewriterGeneration) return;
      if (text.length > 0) {
        text = text.slice(0, -1);
        box.placeholder = text;
        typewriterTimerId = window.setTimeout(removeChar, PLACEHOLDER_TYPE_DELETE_MS);
        return;
      }
      startTyping();
    };
    if (current.length === 0) startTyping();
    else typewriterTimerId = window.setTimeout(removeChar, PLACEHOLDER_TYPE_DELETE_MS);
  };

  const getHintKeys = () => (batteryHintText ? [PLACEHOLDER_BATTERY_KEY, ...PLACEHOLDER_HINT_KEYS] : PLACEHOLDER_HINT_KEYS);
  const getHintTextByKey = (key) => (key === PLACEHOLDER_BATTERY_KEY ? batteryHintText : t(key));
  const getCurrentHintKey = () => {
    if (!hintsStarted) return null;
    const keys = getHintKeys();
    return keys[hintIndex % keys.length];
  };
  const getCurrentHintText = () => {
    const key = getCurrentHintKey();
    if (!key) return t("searchPlaceholder");
    return getHintTextByKey(key);
  };

  const getRoleButtonTitle = (button) => {
    if (!button) return "";
    const spanText = button.querySelector("span")?.textContent?.trim();
    if (spanText) return spanText;
    return (button.getAttribute("aria-label") || "").trim();
  };

  const refreshSearchPlaceholder = () => {
    const currentSearchBox = document.getElementById("searchBox");
    if (!currentSearchBox) { console.error(`${NS} Required element not found: #searchBox`); return; }
    // 入力中はプレースホルダーを動かして邪魔しない
    if (currentSearchBox.value !== "") { cancelTypewriter(); return; }
    const roleLabel = getRoleButtonTitle(hoveredRoleButton || focusedRoleButton);
    applyPlaceholder(roleLabel || getCurrentHintText());
  };

  const advanceHint = () => {
    hintIndex = (hintIndex + 1) % getHintKeys().length;
    refreshSearchPlaceholder();
  };
  const startHintInterval = () => {
    if (hintIntervalId) window.clearInterval(hintIntervalId);
    hintIntervalId = window.setInterval(advanceHint, PLACEHOLDER_HINT_INTERVAL_MS);
  };
  const startHints = () => {
    if (hintsStarted) return;
    hintsStarted = true;
    introTimeoutId = 0;
    hintIndex = 0;
    refreshSearchPlaceholder();
    startHintInterval();
    console.log(`${NS} Placeholder hints started (${getHintKeys().length} hints).`);
  };

  /* ===== バッテリー残量ヒント（30%以下: 残量低下 / 10%以下: 充電しましょう。0%は表示しない） ===== */
  const applyBatteryLevel = (level) => {
    const rawLevel = Number(level);
    if (!Number.isFinite(rawLevel)) return;
    const percent = Math.round(Math.min(1, Math.max(0, rawLevel)) * 100);
    let nextText = "";
    if (percent >= 1 && percent <= 10) nextText = `充電しましょう:${percent}%`;
    else if (percent >= 1 && percent <= 30) nextText = `バッテリー残量低下:${percent}%`;
    if (nextText === batteryHintText) return;
    batteryHintText = nextText;
    console.log(`${NS} Battery hint updated: ${batteryHintText || "(none)"}`);
    if (!hintsStarted) return;
    // バッテリー状態が変わったら先頭（バッテリー低下時）または通常の先頭ヒントへすぐ切り替える
    hintIndex = 0;
    startHintInterval();
    refreshSearchPlaceholder();
  };
  const initBatteryHint = () => {
    if (typeof navigator.getBattery !== "function") return;
    try {
      navigator.getBattery().then((battery) => {
        applyBatteryLevel(battery.level);
        battery.addEventListener("levelchange", () => applyBatteryLevel(battery.level));
      }).catch((error) => console.warn(`${NS} Battery API failed:`, error));
    } catch (error) { console.warn(`${NS} Battery API unavailable:`, error); }
  };

  /* ===== ヒント表示中の Tab キー / 検索ボタン連動 ===== */
  const scrollToSettingsSection = (sectionName, attempt = 0) => {
    const section = document.querySelector(`.newtab-dialog [data-settings-section="${sectionName}"]`);
    if (!section) { if (attempt < 30) window.requestAnimationFrame(() => scrollToSettingsSection(sectionName, attempt + 1)); return; }
    try { section.scrollIntoView({ block: "start" }); } catch (error) { section.scrollIntoView(); }
    if (sectionName === "shortcuts") {
      const search = section.querySelector(".newtab-shortcut-search");
      if (search) { try { search.focus({ preventScroll: true }); } catch (error) { search.focus(); } }
    }
  };
  const openSettingsSection = (sectionName) => {
    Promise.resolve(showSettingsDialog("customize")).catch((error) => console.error("[Settings] Open failed:", error));
    window.requestAnimationFrame(() => scrollToSettingsSection(sectionName));
  };
  const openAppSearchFromHint = () => {
    cancelTypewriter();
    hideMainSuggestions("hint action");
    lastDropdownQuery = null; // 同じクエリでも必ず候補ドロップダウンを開き直す
    handleAppSearchClick();
    const dropdown = document.getElementById("appSearchDropdown");
    if (dropdown && searchBox.value.trim() === "@") dropdown.classList.add("visible");
  };
  const runCurrentHintAction = () => {
    if (searchBox.value !== "") return false;
    if (hoveredRoleButton || focusedRoleButton) return false;
    const key = getCurrentHintKey();
    switch (key) {
      case "hintAppVisibility": openSettingsSection("shortcuts"); return true;
      case "hintWallpaper": openSettingsSection("wallpaper"); return true;
      case "hintSearchEngine": openSettingsSection("searchEngine"); return true;
      case "hintYoutube":
      case "hintChatgpt": openAppSearchFromHint(); return true;
      default: return false; // 並び順ヒント・バッテリーヒントは何もしない
    }
  };
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Tab" || event.shiftKey || event.ctrlKey || event.altKey || event.metaKey || event.isComposing) return;
    if (document.querySelector(".newtab-dialog")) return; // ダイアログ表示中は通常のフォーカス移動
    const active = document.activeElement;
    // 検索欄（または何もフォーカスされていない状態）のときだけ連動する
    if (active && active !== document.body && active !== document.documentElement && active !== searchBox) return;
    if (!runCurrentHintAction()) return;
    event.preventDefault();
    event.stopPropagation();
  }, true);
  const searchSubmitButton = document.querySelector(".searchbtn") || document.getElementById("searchButton");
  if (searchSubmitButton) searchSubmitButton.addEventListener("click", (event) => {
    if (!runCurrentHintAction()) return;
    event.preventDefault();
    event.stopImmediatePropagation();
  });

  const bindRoleButtons = () => {
    document.querySelectorAll(ROLE_BUTTON_SELECTOR).forEach((button) => {
      if (button.dataset.rolePlaceholderBound === "true") return;
      button.dataset.rolePlaceholderBound = "true";
      button.addEventListener("mouseenter", () => {
        hoveredRoleButton = button;
        refreshSearchPlaceholder();
      });
      button.addEventListener("mouseleave", () => {
        if (hoveredRoleButton === button) hoveredRoleButton = null;
        refreshSearchPlaceholder();
      });
      button.addEventListener("focus", () => {
        focusedRoleButton = button;
        refreshSearchPlaceholder();
      });
      button.addEventListener("blur", () => {
        if (focusedRoleButton === button) focusedRoleButton = null;
        refreshSearchPlaceholder();
      });
    });
  };

  bindRoleButtons();
  searchBox.addEventListener("input", refreshSearchPlaceholder);

  // 言語切替でボタンの span ラベルが書き換わったときも、
  // 表示中の役割表示と元のプレースホルダーの両方を最新の言語へ追従させる
  new MutationObserver(() => {
    bindRoleButtons();
    refreshSearchPlaceholder();
  }).observe(roleButtonGroup, { childList: true, subtree: true, characterData: true });

  initBatteryHint();

  const elapsed = Date.now() - pageStart;
  if (elapsed >= PLACEHOLDER_INTRO_MS) startHints();
  else introTimeoutId = window.setTimeout(startHints, PLACEHOLDER_INTRO_MS - elapsed);

  refreshSearchPlaceholder();
  console.log(`${NS} Role button placeholder script initialized`);
};
const revealShortcuts = () => {
  const root = getEl("#mainShortcuts");
  if (!root) { console.error("[Shortcut] Reveal failed: #mainShortcuts not found."); return; }
  if (!root.querySelector(".main-shortcut-item")) { console.error("[Shortcut] Reveal skipped: no shortcuts rendered."); return; }
  // 2フレーム待って、レイアウトと行の配置が確定してから表示する
  requestAnimationFrame(() => requestAnimationFrame(() => {
    root.classList.add("show");
    console.log("[Shortcut] .show added to #mainShortcuts.");
  }));
};
const init = async () => {
  console.log("[Wallpaper] Initializing...");
  const wallpaperTask = Promise.resolve().then(initWallpaper);
  const iconTask = loadIconsFromZip();
  let iconsReady = false;

  try {
    const iconMap = await iconTask;
    window._iconMap = iconMap;
    iconsReady = iconMap.size > 0; // ZIPの解凍に成功したときだけtrue
  } catch (error) {
    console.error("[Shortcut] Icon init failed.", error);
    window._iconMap = new Map();
  }

  await wallpaperTask;
  try { await loadCustomShortcutData(); } catch (error) { customShortcutsCache = []; console.error("[Settings] Custom shortcut init failed:", error); }
  try { await loadHiddenShortcuts(); } catch (error) { hiddenShortcutKeys = new Set(); console.error("[Settings] Hidden shortcut init failed:", error); }
  loadSearchEngineSettings();
  applyUILanguage();
  applyAppearanceSettings();
  setupRolePlaceholder();

  if (window.renderShortcuts && window._iconMap) {
    try { window.renderShortcuts(window._iconMap); }
    catch (e) { console.error("[Beta] renderShortcuts failed:", e); window.renderShortcuts(new Map()); }
  }

  if (window.setupSearchAndHistory) window.setupSearchAndHistory();
  setupSettingsControls();

  // ショートカットの描画とZIP解凍が完了している場合のみ表示する
  if (iconsReady) revealShortcuts();

  runExtensions().catch((error) => console.error("[Ext] Run failed:", error));
  initializeAccountSync().catch((error) => console.error("[Sync] Initialization failed:", error));
  console.log("[Wallpaper] Initialization completed.");
};
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
else init();
window.renderShortcuts = renderShortcuts;
window.setupSearchAndHistory = setupSearchAndHistory;
})();