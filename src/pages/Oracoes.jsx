import Header from "../components/Header";
import Footer from "../components/Footer";
import CardOracao from "../components/CardOracao";

export default function Oracoes() {
  const categorias = [
    {
      title: "Orações Diárias",
      description: "Pequenas orações para começar ou terminar o dia.",
      bgColor: "bg-[#A8E6CF]",
      textColor: "text-gray-700",
    },
    {
      title: "Terço e Via-Sacra",
      description: "Siga passo a passo as devoções tradicionais.",
      bgColor: "bg-[#6EC1E4]",
      textColor: "text-white",
    },
    {
      title: "Novenas e Santos",
      description: "Orações especiais em devoção aos santos e novenas.",
      bgColor: "bg-[#F4D35E]",
      textColor: "text-gray-800",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Header />

      <main className="flex-grow">
        {/* Categorias de Orações */}
        <section className="py-12 container mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#2A4D69] mb-8 flex items-center justify-center">
            Categorias de Orações
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categorias.map((cat, index) => (
              <CardOracao
                key={index}
                title={cat.title}
                description={cat.description}
                bgColor={cat.bgColor}
                textColor={cat.textColor}
              />
            ))}
          </div>
        </section>

        {/* Funcionalidades Futuras */}
        <section className="py-12 bg-[#F4F4F4]">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-[#2A4D69] mb-6">
              Funcionalidades Futuras
            </h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Terço interativo</li>
              <li>Áudio das orações</li>
              <li>Mural de pedidos de oração</li>
              <li>Oração do dia dinâmica</li>
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
