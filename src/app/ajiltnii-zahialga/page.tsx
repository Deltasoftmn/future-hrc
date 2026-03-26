import { EmployerOrderForm } from "@/components/orders/EmployerOrderForm";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { ScrollToTop } from "@/components/site/ScrollToTop";
import { TopBar } from "@/components/site/TopBar";

export default function AjiltniiZahialgaPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-slate-900">
      <TopBar />
      <Navbar />
      <main className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-4xl rounded-2xl border border-slate-100 bg-white p-6 shadow-card sm:p-10">
            <EmployerOrderForm />
          </div>
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

