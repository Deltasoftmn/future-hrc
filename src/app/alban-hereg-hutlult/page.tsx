import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { ScrollToTop } from "@/components/site/ScrollToTop";
import { TopBar } from "@/components/site/TopBar";

type Section = {
  title: string;
  bullets?: string[];
};

const SECTIONS: Section[] = [
  {
    title: "Албан хэрэг хөтлөлтийн нийтлэг ойлголт",
    bullets: [
      "Архив, Албан хэрэг хөтлөлтийн шатанд шаардагдах эрх зүйн акт",
      "Албан хэрэг хөтлөлтийн талаар байгууллагын удирдлага, ажилтны хүлээх үүрэг",
    ],
  },
  {
    title: "Байгууллагын үйл ажиллагааг баримтжуулах",
    bullets: [
      "Баримт бичиг зохион бүрдүүлэхэд тавигдах шаардлага",
      "Баримт бичгийн нэр төрөл",
      "Баримт бичгийн бүрдэл",
    ],
  },
  {
    title: "Тамга, тэмдэг, хэвлэмэл хуудас ашиглах, хэрэглэх, хадгалах",
    bullets: [
      "Тамга, тэмдэг",
      "Хэвлэмэл хуудас ашиглах, хэрэглэх",
      "Хэвлэмэл хуудасны хадгалалт, зарцуулалт",
    ],
  },
  {
    title: "Баримт бичгийн эргэлтийн зохион байгуулалт",
    bullets: [
      "Ирсэн баримт бичигтэй ажиллах",
      "Явуулж баримт бичигтэй ажиллах",
      "Баримт бичгийг боловсруулах, дотоодын баримт бичигтэй ажиллах",
      "Баримт бичгийг боловсруулахад тавих хяналт",
    ],
  },
  {
    title: "Баримт бичгийн шийдвэрлэлтийн хяналт тавих, ангилан төрөлжүүлэх",
    bullets: [
      "Баримт бичгийн шийдвэрлэх хугацаа",
      "Баримт бичгийн шийдвэрлэлтийн хяналт тавих",
      "Нууц баримт бичгийг ангилан төрөлжүүлэх, албан хэрэг бүрдүүлэх",
      "Нууц баримт бичиг, мэдээлэлтэй ажиллах ажлын зохион байгуулалт",
    ],
  },
  { title: "Албан хэрэг хөтлөлтийн үйл ажиллагаанд хориглох зүйл" },
  { title: "Албан хэрэг хөтлөлтийн үйл ажиллагаанд ашиглах мэдээллийн системийн шаардлага" },
];

export default function AlbanHeregHutlultPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-slate-900">
      <TopBar />
      <Navbar />
      <main className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <h1 className="text-center font-serif text-2xl font-bold uppercase tracking-wide text-slate-900 sm:text-3xl">
            АЛБАН ХЭРЭГ ХӨТЛӨЛТИЙН СУРГАЛТЫН АГУУЛГА
          </h1>

          <ol className="mx-auto mt-10 max-w-5xl list-decimal space-y-6 pl-5 text-base text-slate-700 sm:text-lg">
            {SECTIONS.map((s) => (
              <li key={s.title}>
                <div className="font-medium">{s.title}</div>
                {s.bullets && (
                  <ul className="mt-2 list-disc space-y-1 pl-6 text-[0.98em] text-slate-600">
                    {s.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

