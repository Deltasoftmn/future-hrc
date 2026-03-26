import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { ScrollToTop } from "@/components/site/ScrollToTop";
import { TopBar } from "@/components/site/TopBar";

const ITEMS = [
  "Хөтөлбөрийн нэрийн жагсаалт боловсруулах",
  "Хадгаламжийн нэгж бүрдүүлэх",
  "Хадгаламжийн нэгж үдэх, хавтаслах",
  "Баримт бичиг нягтлан шалгах комисс",
  "Данс бүртгэл үйлдэх, батлуулах",
  "Архивын өрөөнд тавигдах шаардлага",
];

export default function ArhivAlbanZeregPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-slate-900">
      <TopBar />
      <Navbar />
      <main className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <h1 className="text-center font-serif text-2xl font-bold uppercase tracking-wide text-slate-900 sm:text-3xl">
            БАЙГУУЛЛАГЫН АРХИВЫН СУРГАЛТЫН АГУУЛГА
          </h1>
          <ol className="mx-auto mt-10 max-w-4xl list-decimal space-y-6 pl-5 text-base text-slate-700 sm:text-lg">
            {ITEMS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

