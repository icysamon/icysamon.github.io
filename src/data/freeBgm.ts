import bgmVol1 from "../assets/album-cover/bgm-vol-1.webp";
import bgmVol2 from "../assets/album-cover/bgm-vol-2.webp";

// Free BGM (moved from blog.icysamon.com/pages/free-bgm/). Each track is served as
// `${base}/${file}.mp3` and `${base}/${file}.ogg`; `file` is the unencoded file name.
const download = "https://download.icysamon.com/music";

export const freeBgmAlbums = [
  {
    id: "bgm-vol-2",
    title: "BGM Vol. 2",
    cover: bgmVol2,
    base: `${download}/2026/bgm-vol-2`,
    tracks: [
      { file: "Candle", title: { ja: "蝋燭", en: "Candle" } },
      { file: "Bass & Drum", title: { ja: "ベースとドラム", en: "Bass & Drum" } },
      { file: "The Count's Mansion", title: { ja: "伯爵の邸宅", en: "The Count's Mansion" } },
      { file: "Fishing", title: { ja: "フィッシング", en: "Fishing" } },
      { file: "Work Out", title: { ja: "筋トレ", en: "Work Out" } },
      { file: "View from the Window", title: { ja: "窓辺からの景色", en: "View from the Window" } },
    ],
  },
  {
    id: "bgm-vol-1",
    title: "BGM Vol. 1",
    cover: bgmVol1,
    base: `${download}/2025/bgm-vol-1`,
    tracks: [
      { file: "Halloween Monsters' Tavern", title: { ja: "ハロウィンモンスターたちの酒場", en: "Halloween Monsters' Tavern" } },
      { file: "Skydiving", title: { ja: "スカイダイビング", en: "Skydiving" } },
      { file: "When Autumn Meets Winter", title: { ja: "紅葉と雪のコラボ", en: "When Autumn Meets Winter" } },
      { file: "First Crush", title: { ja: "初恋", en: "First Crush" } },
      { file: "Heaven & Hell", title: { ja: "天国地獄", en: "Heaven & Hell" } },
      { file: "Great Sage", title: { ja: "大賢者", en: "Great Sage" } },
    ],
  },
];

export const trackUrl = (base: string, file: string, ext: "mp3" | "ogg") =>
  `${base}/${encodeURIComponent(file).replace(/'/g, "%27")}.${ext}`;
