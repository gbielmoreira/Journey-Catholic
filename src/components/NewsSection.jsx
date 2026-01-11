import NewsCard from "./NewsCard";

const newsData = [
  {
    title: "Papa lança mensagem de esperança",
    summary: "O Papa enfatiza a importância da oração diária e da solidariedade entre os fiéis.",
  },
  {
    title: "Novo curso catequético online",
    summary: "Plataforma oferece materiais interativos para crianças e jovens, totalmente gratuitos.",
  },
  {
    title: "Santuário recebe peregrinos de todo o país",
    summary: "O local histórico abre suas portas para visitantes que buscam momentos de fé e reflexão.",
  },
  {
    title: "Evento de música sacra atrai milhares",
    summary: "Apresentações de corais e músicos locais celebram a espiritualidade e a cultura católica.",
  },
];

export default function NewsSection() {
  return (
    <section className="py-12 bg-[#F4F4F4]">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-[#2A4D69] mb-6">Perguntas que ninguém responde:</h2>
        <h3 className="text-lg md:text-xl font-medium text-[#2A4D69] max-w-prose leading-relaxed mb-8">
          Espaço para dúvidas sobre fé, Deus, sofrimento e vida cristã, com respostas simples e humanas.</h3>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {newsData.map((news, index) => (
            <NewsCard key={index} title={news.title} summary={news.summary} />
          ))}
        </div>
      </div>
    </section>
  );
}
