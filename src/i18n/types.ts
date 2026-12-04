/**
 * Every string on the page, per language. Strings named `*Html` hold trusted inline markup
 * (strong, a, code, kbd, s, u, mark) written here, and are rendered with `set:html`.
 */
export type Lang = 'en' | 'es';

export interface Example {
  /** `~` marks a filler that is removed, `!` a misheard word that is corrected. */
  raw: string;
  clean: string;
}

export interface Dict {
  lang: Lang;
  /** BCP 47 for og:locale. */
  ogLocale: string;
  /** The path of this page and of the other language. */
  path: string;
  meta: { title: string; description: string };
  skip: string;
  nav: {
    home: string;
    sectionsLabel: string;
    sections: { id: string; label: string }[];
    langLabel: string;
    themeLabel: string;
  };
  /** Copy the client scripts own, serialised into the page as JSON. */
  client: {
    win: string;
    mac: string;
    other: string;
    toLight: string;
    toDark: string;
    transcribing: string;
    polishing: string;
    /** the pill while a spoken change is made */
    applying: string;
    keys: { win: string[]; mac: string[] };
    baTag: [string, string];
    baSr: [string, string];
    examples: [Example, Example, Example];
  };
  allDownloads: string;
  hero: {
    h1: string;
    lead: string;
    press: string;
    andTalk: string;
    facts: string[];
    sceneSr: string;
  };
  /** The app's own labels, as they appear in the crops of its UI. */
  app: {
    newMessage: string;
    to: string;
    address: string;
    subject: string;
    meeting: string;
    greeting: string;
    yourDictation: string;
    changeByVoice: string;
    clean: string;
    insertIn: string;
    insert: string;
    copy: string;
    /** the review's ghost button that shows the text as heard */
    unpolished: string;
    /** the main shortcut as the review's key cap shows it */
    voiceKeys: string;
    hint: string;
    /** the review's hint while a change is dictated */
    editHint: string;
    /** under the pill while a change is dictated */
    applyHint: string;
    allDictations: string;
    history: string;
    searchHistory: string;
    historyNote: string;
    copyUnpolished: string;
    delete: string;
    inserted: string;
    discarded: string;
    historyItems: [string, string, string];
    nav: { title: string; sub: string }[];
    status: string;
    ready: string;
    polishes: string;
    yourWords: string;
    vocabulary: string;
    dictionary: string;
    dictionaryNote: string;
    searchWords: string;
    addWord: string;
    writtenAs: string;
    mightHear: string;
    whatItDoes: string;
    hears: [[string, string], [string]];
    alwaysRight: string;
    edit: string;
    savedTexts: string;
    savedNote: string;
    search: string;
    new: string;
    myEmail: string;
    myEmailPhrase: string;
    whenYouSay: string;
    tiroWrites: string;
    asIs: string;
    howItComesOut: string;
    editBefore: string;
    editOld: string;
    editNew: string;
    editAfter: string;
    sayTheChange: string;
    applying: string;
    keyDest: string;
  };
  ba: {
    title: string;
    introHtml: string;
    tabs: [string, string, string];
    list: { k: string; sayHtml: string; gotHtml: string }[];
    youSay: string;
    tiroWrites: string;
    note: string;
  };
  features: {
    title: string;
    intro: string;
    anyApp: { h: string; p: string; apps: string[]; typed: string };
    live: { h: string; p: string; words: string[] };
    review: { h: string; p: string };
    words: { h: string; p: string };
    fix: { h: string; p: string; cmd: string };
    keys: { h: string; p: string; cmd: string; sent: string };
  };
  how: {
    title: string;
    legend: string;
    steps: { h: string; p: string }[];
    stayTitle: string;
    stayLede: string;
    stayHtml: string[];
  };
  install: {
    title: string;
    stepsHtml: string[];
    needTitle: string;
    need: { dt: string; dd: string }[];
    unsigned: string;
    firstTitle: string;
    firstHtml: string[];
    moreShortcuts: string;
    shortcutHead: [string, string, string];
    shortcuts: { to: string; winHtml: string; macHtml: string }[];
    hold: string;
    settings: string;
  };
  compare: {
    title: string;
    tableLabel: string;
    question: string;
    cols: [string, string, string, string, string];
    rows: { h: string; cells: [string, string, string, string, string] }[];
    drag: string;
    altTitle: string;
    altP: string;
    checkedHtml: string;
  };
  faq: { title: string; items: { q: string; aHtml: string }[] };
  footer: { licenseHtml: string; source: string; tagline: string };
}
