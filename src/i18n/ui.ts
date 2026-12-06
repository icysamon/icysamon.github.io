export const showDefaultLang = false;

export const languages = {
  ja: '日本語',
  en: 'English',
};

export const defaultLang = 'ja';

export const ui = {
  ja: {
    'nav.home': 'ホーム',
    'nav.about': 'プロフィール',
    'nav.electronicWork': '電子工作',
    'nav.game': '自作ゲーム',
    'nav.music': '音楽',
    'sns.twitter': 'Twitter',
    'nav.blog': 'ブログ',
    'nav.streaming': '音楽配信',
    'nav.request': 'リクエスト（停止中）',
    'dictionary.otherPlatforms': 'その他',
    'dictionary.niconico': 'ニコニコ',
    'dictionary.song': '新曲です↓',
    'profile.name': 'icysamon',
    'profile.description': '𓆝𓂃 𓈒𓏸',

    'release.kawaiiSqueeze.title': 'かわいいぎゅっと！',
    'release.kawaiiSqueeze.subtitle': '2026年10月4日',
    'release.kawaiiSqueeze.url': 'https://linkco.re/CC6eP5GY',

    'link.blog': 'https://blog.icysamon.com',
    'link.tunecore': 'https://www.tunecore.co.jp/artists/icysamon',
    'backToTop': 'トップに戻る',
    'meta.description': 'icysamon のホームページです。',
    'dictionary.privacyPolicy': 'プライバシーポリシー',
    'dictionary.license': 'ライセンス',
    'nav.footerMenu': 'フッターメニュー',

    // Home
    'home.electronicWork.title': '電子工作',
    'home.electronicWork.description': '電子工作の作品です。',
    'home.game.title': '自作ゲーム',
    'home.game.description': 'Unity や Godot で作ったゲームです。',
    'home.music.title': '最新リリース',
    'home.musicWorks.title': '音楽',
    'home.musicWorks.description': 'これまでリリースした楽曲です。',
    //'home.music.description': '音楽作品です。オリジナル曲やカバー曲を公開しています。',

    // Projects
    'project.source': 'ソース',
    'project.article': '記事',
    'project.private': '非公開',

    'project.wifiCsi.title': 'M5StickC Plus：Wi-Fi CSI 送受信（Arduino）',
    'project.wifiCsi.description': '2台の M5StickC Plus で Wi-Fi の CSI（チャネル状態情報）を送受信し、電波の揺らぎを波形で表示します。',

    'project.homekit.title': 'HomeKit ライブラリ（C/C++）',
    'project.homekit.description': 'Raspberry Pi Pico W / Pico 2 W をブリッジなしで Apple HomeKit のアクセサリにする C ライブラリです。',

    'project.ledMatrix.title': 'LED マトリクス（C/C++）',
    'project.ledMatrix.description': 'Raspberry Pi Pico W で、9個の LED を6本の線だけでダイナミック点灯させます。',

    'project.csi3d.title': 'Wi-Fi CSI サブキャリア可視化（Godot）',
    'project.csi3d.description': 'ESP32 で取得した Wi-Fi CSI のサブキャリアを層に分け、振幅の変化に合わせて揺れる 3D で表示します。',

    'project.atoms3Stand.title': 'AtomS3 スタンド',
    'project.atoms3Stand.description': 'M5Stack AtomS3 を立てて置くためのスタンドを Fusion で設計し、3D プリンターで作成しました。',

    'project.tm1637.title': 'TM1637 ライブラリ（C/C++）',
    'project.tm1637.description': 'Raspberry Pi Pico 向け、ディスプレイチップ TM1637 の C/C++ ライブラリです。',

    'project.dht20.title': '温湿度センサー DHT20 ライブラリ（MicroPython）',
    'project.dht20.description': 'Raspberry Pi Pico 向け、温湿度センサー DHT20 の MicroPython ライブラリです。',

    'project.sg90.title': 'サーボモーター SG-90 ライブラリ',
    'project.sg90.description': 'Raspberry Pi Pico 向け、サーボモーター SG-90 の MicroPython & C/C++ ライブラリです。',

    'project.stm32DHT20.title': 'STM32：温湿度センサー DHT20 ライブラリ（MicroPython）',
    'project.stm32DHT20.description': 'STM32 向け、温湿度センサー DHT20 の C/C++ ライブラリです。',

    'project.pixelFontsDesigner.title': 'フォントデザイナー',
    'project.pixelFontsDesigner.description': 'ディスプレイ SSD1306 向けのフォントデザイナーアプリです。',

    'game.another.title': 'もう',
    'game.another.description': 'Unity 一週間ゲームジャム お題「もうひとつ」の参加作です。',

    'game.chartMagician.title': '譜面の魔法使い',
    'game.chartMagician.description': '「 Godotでゆるっとゲーム制作祭４」の参加作です。',

    'game.endlessJourney.title': '終わりなき旅',
    'game.endlessJourney.description': '「Unity（中国）開発者コミュニティゲームジャム」の参加作です。',

    'game.lightYearsTraveler.title': '光年の旅人',
    'game.lightYearsTraveler.description': '「 Godot Wild Jam #71 」の参加作です。',

    'game.find.title': '痕跡',
    'game.find.description': '「BOOOMJAM（中国）」の参加作です。',

    'game.happyHappyHappy.title': 'HappyHappyHappy',
    'game.happyHappyHappy.description': '「BOOOMJAM（中国）」の参加作です。',

    'game.unfinishedPuzzle.title': '未完成のパズル',
    'game.unfinishedPuzzle.description': '「BOOOMJAM（中国）」の参加作です。',

    // Free BGM
    'nav.freeBgm': 'フリー BGM',
    'home.freeBgm.title': 'フリー BGM',
    'home.freeBgm.description': '個人・商用を問わず無料で使えるオリジナル BGM です。',
    'freeBgm.description': '個人・商用を問わず無料で使えるオリジナル BGM です。ご利用前に利用規約をお読みください。',
    'freeBgm.terms': '利用規約',
    'freeBgm.play': '再生',
    'freeBgm.pause': '一時停止',
    'freeBgm.prev': '前の曲',
    'freeBgm.next': '次の曲',
    'freeBgm.seek': '再生位置',
    'freeBgm.volume': '音量',
    'freeBgm.mute': 'ミュート',
    'freeBgm.unmute': 'ミュート解除',

    // AI tools
    'nav.aiTools': 'AI ツール',
    'home.aiTools.title': 'AI ツール',
    'home.aiTools.description': 'AI で作成した Web ツールです。',
    'aiTools.description': 'AI で作成した Web ツールです。',
    'aiTools.open': '開く',
    'aiTools.source': 'ソース',
    'aiTools.epub.title': 'EPUB・PDF 編集ツール',
    'aiTools.epub.description': 'EPUB と PDF のタイトル・作者・シリーズ・表紙を、1冊ずつでもまとめてでも書き換えられます。ファイルはアップロードされず、すべて手元で処理されます。',
    'aiTools.epub.url': 'https://epub.icysamon.com',
    'aiTools.mosaic.title': '画像モザイク',
    'aiTools.mosaic.description': '画像の一部にモザイク・ぼかし・塗りつぶしをかける、ブラウザだけで動く道具です。',
    'aiTools.mosaic.url': 'https://mosaic.icysamon.com',
    'aiTools.midi.title': 'MIDI プレイヤー',
    'aiTools.midi.description': '音声ファイルと MIDI ファイルを読み込んで、音に合わせて MIDI を可視化しながら再生します。',
    'aiTools.midi.url': 'https://midi.icysamon.com',
  },
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.electronicWork': 'Electronic Work',
    'nav.game': 'Game Dev',
    'nav.music': 'Music',
    'sns.twitter': 'Twitter',
    'nav.blog': 'Blog',
    'nav.streaming': 'Streaming',
    'nav.request': 'Request (Closed)',
    'dictionary.otherPlatforms': 'Others',
    'dictionary.niconico': 'Niconico',
    'dictionary.song': 'New Song ↓',
    'profile.name': 'icysamon',
    'profile.description': '𓆝𓂃 𓈒𓏸',
    'release.kawaiiSqueeze.title': 'KAWAII Squeeze!',
    'release.kawaiiSqueeze.subtitle': 'October 4, 2026',
    'release.kawaiiSqueeze.url': 'https://linkco.re/CC6eP5GY?lang=en',
    'link.blog': 'https://blog.icysamon.com/en',
    'link.tunecore': 'https://www.tunecore.co.jp/artists/icysamon?artistPagePath=icysamon&lang=en',
    'backToTop': 'Back to top',
    'meta.description': "icysamon's homepage.",
    'dictionary.privacyPolicy': 'Privacy Policy',
    'dictionary.license': 'License',
    'nav.footerMenu': 'Footer menu',

    // Home
    'home.electronicWork.title': 'Electronic Work',
    'home.electronicWork.description': 'Electronics projects.',
    'home.game.title': 'Game Dev',
    'home.game.description': 'Games made with Unity and Godot.',
    'home.music.title': 'Latest Release',
    'home.musicWorks.title': 'Music',
    'home.musicWorks.description': 'Songs released.',
    //'home.music.description': 'This is a music work. Original songs and cover songs are published.',

    // Projects
    'project.source': 'Source',
    'project.article': 'Article',
    'project.private': 'Private',

    'project.wifiCsi.title': 'M5StickC Plus: Wi-Fi CSI Sender & Receiver (Arduino)',
    'project.wifiCsi.description': 'Two M5StickC Plus devices send and receive Wi-Fi CSI (channel state information) and show how the signal shifts as a waveform.',

    'project.homekit.title': 'HomeKit Library (C/C++)',
    'project.homekit.description': 'A C library that turns a Raspberry Pi Pico W / Pico 2 W into an Apple HomeKit accessory, with no bridge required.',

    'project.ledMatrix.title': 'LED Matrix (C/C++)',
    'project.ledMatrix.description': 'Drives nine LEDs with only six wires from a Raspberry Pi Pico W, using dynamic lighting.',

    'project.csi3d.title': 'Wi-Fi CSI Subcarrier Visualizer (Godot)',
    'project.csi3d.description': 'Shows Wi-Fi CSI from an ESP32 in 3D, with each subcarrier on its own layer that sways as its amplitude changes.',

    'project.atoms3Stand.title': 'AtomS3 Stand',
    'project.atoms3Stand.description': 'A stand that holds the M5Stack AtomS3 upright, designed in Fusion and made on a 3D printer.',

    'project.tm1637.title': 'TM1637 Library (C/C++)',
    'project.tm1637.description': 'A C/C++ library for the TM1637 display chip on the Raspberry Pi Pico.',

    'project.dht20.title': 'DHT20 Temperature & Humidity Sensor Library (MicroPython)',
    'project.dht20.description': 'A MicroPython library for the DHT20 temperature and humidity sensor on the Raspberry Pi Pico.',

    'project.sg90.title': 'SG-90 Servo Motor Library',
    'project.sg90.description': 'A MicroPython & C/C++ library for the SG-90 servo motor on the Raspberry Pi Pico.',

    'project.stm32DHT20.title': 'STM32: DHT20 Temperature & Humidity Sensor Library (MicroPython)',
    'project.stm32DHT20.description': 'A C/C++ library for the DHT20 temperature and humidity sensor on STM32.',

    'project.pixelFontsDesigner.title': 'Pixel Fonts Designer',
    'project.pixelFontsDesigner.description': 'A font designer app for the SSD1306 display.',

    'game.another.title': 'Another',
    'game.another.description': 'An entry for the unity1week game jam (Theme: "Another").',

    'game.chartMagician.title': 'The Chart Magician',
    'game.chartMagician.description': 'An entry for the "Godot Casual Game Creation Festival 4".',

    'game.endlessJourney.title': 'The Endless Journey',
    'game.endlessJourney.description': 'An entry for the "Unity (China) Developer Community Game Jam".',

    'game.lightYearsTraveler.title': 'Light Years Traveler',
    'game.lightYearsTraveler.description': 'An entry for the "Godot Wild Jam #71".',

    'game.find.title': 'Find',
    'game.find.description': 'An entry for "BOOOMJAM (China)".',

    'game.happyHappyHappy.title': 'HappyHappyHappy',
    'game.happyHappyHappy.description': 'An entry for "BOOOMJAM (China)".',

    'game.unfinishedPuzzle.title': 'Unfinished Puzzle',
    'game.unfinishedPuzzle.description': 'An entry for "BOOOMJAM (China)".',

    // Free BGM
    'nav.freeBgm': 'Free BGM',
    'home.freeBgm.title': 'Free BGM',
    'home.freeBgm.description': 'Original background music, free for personal and commercial use.',
    'freeBgm.description': 'Original background music, free for personal and commercial use. Please read the Terms of Use first.',
    'freeBgm.terms': 'Terms of Use',
    'freeBgm.play': 'Play',
    'freeBgm.pause': 'Pause',
    'freeBgm.prev': 'Previous track',
    'freeBgm.next': 'Next track',
    'freeBgm.seek': 'Seek',
    'freeBgm.volume': 'Volume',
    'freeBgm.mute': 'Mute',
    'freeBgm.unmute': 'Unmute',

    // AI tools
    'nav.aiTools': 'AI Tools',
    'home.aiTools.title': 'AI Tools',
    'home.aiTools.description': 'Web tools made with AI.',
    'aiTools.description': 'Web tools made with AI.',
    'aiTools.open': 'Open',
    'aiTools.source': 'Source',
    'aiTools.epub.title': 'EPUB & PDF Editor',
    'aiTools.epub.description': 'Edit the title, author, series and cover of EPUB and PDF files, one book at a time or in batches. Everything runs on your device; files are never uploaded.',
    'aiTools.epub.url': 'https://epub.icysamon.com',
    'aiTools.mosaic.title': 'Image Mosaic',
    'aiTools.mosaic.description': 'A quiet browser tool for pixelating, blurring, or covering parts of an image.',
    'aiTools.mosaic.url': 'https://mosaic.icysamon.com/en/',
    'aiTools.midi.title': 'MIDI Player',
    'aiTools.midi.description': 'Load an audio file and a MIDI file, then play them back with the MIDI visualized in time with the sound.',
    'aiTools.midi.url': 'https://midi.icysamon.com',
  },
} as const;