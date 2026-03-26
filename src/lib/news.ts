export type NewsContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "bullets"; items: string[] };

export type NewsItem = {
  slug: string;
  title: string;
  date: string;
  excerpt?: string;
  imageSrc?: string;
  gallery?: string[];
  content: NewsContentBlock[];
  thumbClass: string;
  thumbLabel?: string;
};

export const NEWS: NewsItem[] = [
  {
    slug: "soyol-tanaas-ehelne",
    title: "“Соёл танаас эхэлнэ” аянд нэгдлээ.",
    date: "2025 оны 2 сарын 4",
    excerpt: "“Соёл танаас эхэлнэ” аянд нэгдлээ.",
    imageSrc: "/news/medee1.jpg",
    thumbClass: "from-slate-900 via-brand-dark to-brand-blue",
    thumbLabel: "Соёл танаас эхэлнэ",
    content: [
      { type: "paragraph", text: "“Соёл танаас эхэлнэ” аянд нэгдлээ." },
    ],
  },
  {
    slug: "world-womens-forum-2024",
    title: "WORLD WOMEN’S FORUM 2024",
    date: "2024 оны 10 сарын 22–23",
    excerpt:
      "TOWARDS GREEN FUTURE — Дэлхийн эмэгтэйчүүдийн чуулга уулзалт Монголд анх удаа зохион байгуулагдаж байна.",
    imageSrc: "/news/medee2.jpg",
    thumbClass: "from-rose-100 via-white to-emerald-100",
    thumbLabel: "WORLD WOMEN’S FORUM 2024",
    content: [
      { type: "paragraph", text: "WORLD WOMEN’S FORUM 2024" },
      { type: "paragraph", text: "TOWARDS GREEN FUTURE" },
      {
        type: "paragraph",
        text: "Дэлхийн эмэгтэйчүүдийн чуулга уулзалт Монголд анх удаа 22–23-ны хооронд Төрийн ордонд дараах сэдвүүдийн хүрээнд зохион байгуулагдаж байна.",
      },
      {
        type: "bullets",
        items: [
          "Байгаль орчинд чиглэсэн үйл ажиллагааг эрчимжүүлэхэд эмэгтэй манлайлагчдын оролцоо (UN-WOMEN, UNEP)",
          "Тогтвортой ирээдүй: Хүнсний тогтолцоог бүрдүүлэхэд эмэгтэйчүүдийн үүрэг (FAO, IOM & WHO)",
          "Цахим эдийн засаг дахь энтрепренер эмэгтэйчүүдийн оролцоо (MNCCI, ESCAP, UNIDO)",
          "Тэгш, хүртээмжтэй жендэрийн мэдрэмжтэй эдийн засгийн тогтолцоог бэхжүүлэх нь (UNDP)",
          "Эмэгтэйчүүд, охидыг чадавхижуулахад боловсролын ач холбогдол, нөлөө (UNICEF & UNFPA)",
          "Спорт, урлаг, соёлын салбар дахь жендэрийн тэгш байдал (UNESCO)",
          "Малчдыг чадавхижуулах нь: Эмэгтэйчүүд ба уур амьсгалын шийдэл",
        ],
      },
    ],
  },
  {
    slug: "uul-uuriin-uzesgelen-2024",
    title: "Уул уурхайн үзэсгэлэн 2024",
    date: "2024 он",
    excerpt: "FUTURE HR CONSULTING LLC — Уул уурхайн үзэсгэлэн 2024 чуулганд оролцож байна.",
    imageSrc: "/news/medee3.jpg",
    thumbClass: "from-slate-800 to-slate-950",
    thumbLabel: "Mining Expo 2024",
    content: [
      { type: "paragraph", text: "FUTURE HR CONSULTING LLC" },
      { type: "paragraph", text: "Уул уурхайн үзэсгэлэн 2024 чуулганд оролцож байна." },
      { type: "paragraph", text: "#futurehrconsultingllc" },
    ],
  },
  {
    slug: "women-owned-sertifikat",
    title: "Women Owned тохирлын гэрчилгээ",
    date: "2024 он",
    excerpt:
      "Future HR Consulting LLC — МҮХАҮТ, Голомт банк-ны хамтарсан Women Owned тохирлын гэрчилгээ тэмдэгээ гардан авлаа.",
    imageSrc: "/news/medee4.jpg",
    gallery: ["/news/medee4.jpg", "/news/medee4-1.jpg"],
    thumbClass: "from-violet-200 to-fuchsia-50",
    thumbLabel: "WON",
    content: [
      { type: "paragraph", text: "Women Owned тохирлын гэрчилгээ" },
      { type: "paragraph", text: "Future HR Consulting LLC" },
      {
        type: "paragraph",
        text: "МҮХАҮТ, Голомт банк-ны хамтарсан Women Owned тохирлын гэрчилгээ тэмдэгээ гардан авлаа.",
      },
    ],
  },
  {
    slug: "shine-jiliin-mend",
    title: "Шинэ жилийн мэнд хүргэе!",
    date: "2024 оны 12 сар",
    excerpt:
      "Эрхэм харилцагч, хамтрагч та бүхэндээ шинэ жилийн баярын мэнд хүргэе. 2024 ондоо хамтдаа хөгжсөн дурсамж дүүрэн жил байлаа.",
    imageSrc: "/news/medee5.jpg",
    thumbClass: "from-brand-blue via-indigo-600 to-slate-900",
    thumbLabel: "Happy New Year",
    content: [
      {
        type: "paragraph",
        text: "Эрхэм харилцагч, хамтрагч та бүхэндээ шинэ жилийн баярын мэнд хүргэе.",
      },
      {
        type: "paragraph",
        text: "2024 ондоо хамтдаа хөгжсөн, суралцсан, нөхөрлөсөн дурсамж дүүрэн жил байлаа.",
      },
      {
        type: "paragraph",
        text: "2025 ондоо ихийг төлөвлөж, бүтээсэн амжилт дүүрэн он байх болтугай.",
      },
    ],
  },
];

export function getNewsBySlug(slug: string) {
  return NEWS.find((n) => n.slug === slug);
}

