import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function FeNaVidaReal() {
  const temas = [
    {
      id: 8,
      slug: "fe-na-vida-real",
      title: "Fé na Vida Real",
      description:
        "Conteúdos sobre como viver a fé no dia a dia: ansiedade, pressão social, solidão.",
    },
    {
      id: 9,
      slug: "cristao-na-escola-e-faculdade",
      title: "Cristão na Escola e Faculdade",
      description:
        "Orientações práticas para viver valores cristãos em ambientes difíceis.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-[#2A4D69] mb-8">
          Temas em Destaque
        </h1>

        <div className="grid gap-8 grid-cols-1 md:grid-cols-2">
          {/* Bloco 1 */}
          <section className="p-8 bg-[#F9FAFB] rounded-lg border border-gray-200 shadow-sm">
            <div className="flex flex-col h-full">
              <h2 className="text-2xl font-semibold text-[#2A4D69] mb-3">
                {temas[0].id}. {temas[0].title}
              </h2>
              <p className="text-gray-700 mb-4">{temas[0].description}</p>

              <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
                <li>Ansiedade: práticas para acalmar o coração.</li>
                <li>Pressão social: manter convicções com sabedoria.</li>
                <li>Solidão: encontrar comunidade e sentido.</li>
              </ul>

              <div className="mt-auto">
                <Link
                  to={`/${temas[0].slug}`}
                  className="inline-block px-4 py-2 bg-[#2A4D69] text-white rounded hover:opacity-90"
                >
                  Ler mais
                </Link>
              </div>
            </div>
          </section>

          {/* Bloco 2 */}
          <section className="p-8 bg-[#EFF6FF] rounded-lg border border-gray-200 shadow-sm">
            <div className="flex flex-col h-full">
              <h2 className="text-2xl font-semibold text-[#2A4D69] mb-3">
                {temas[1].id}. {temas[1].title}
              </h2>
              <p className="text-gray-700 mb-4">{temas[1].description}</p>

              <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
                <li>Relacionamentos e amizade cristã.</li>
                <li>Pressões acadêmicas e escolhas éticas.</li>
                <li>Testemunho simples no dia a dia escolar/universitário.</li>
              </ul>

              <div className="mt-auto">
                <Link
                  to={`/${temas[1].slug}`}
                  className="inline-block px-4 py-2 bg-[#2A4D69] text-white rounded hover:opacity-90"
                >
                  Ler mais
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}