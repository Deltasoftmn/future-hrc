type CardProps = {
  title: string;
  description: string;
};

function Card({ title, description }: CardProps) {
  return (
    <article className="rounded-2xl border-2 border-brand-blue bg-white p-6 shadow-sm">
      <h2 className="text-center font-serif text-3xl font-bold text-brand-blue">
        {title}
      </h2>
      <p className="mx-auto mt-4 max-w-3xl text-center text-sm leading-relaxed text-slate-600">
        {description}
      </p>
    </article>
  );
}

export function VisionMission() {
  return (
    <section className="bg-[var(--background)] py-12 sm:py-16">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Card
          title="Алсын хараа"
          description="Дэлхийн жишигт нийцсэн хүний нөөцийн үйлчилгээ үзүүлэгч мэргэжлийн баг болж байгууллагын хөгжлийг дэмжин, урт хугацаанд үнэ цэнэ бүтээх байгууллага байх."
        />
        <Card
          title="Эрхэм зорилго"
          description="Байгууллагын хүний нөөцийн стратегийг хэрэгжүүлэхэд мэргэжлийн зөвлөгөө, шийдэл, сургалтаар тасралтгүй дэмжиж, ажлын гүйцэтгэлийг сайжруулан үр ашиг нэмэгдүүлэх."
        />
      </div>
    </section>
  );
}

