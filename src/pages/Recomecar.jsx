import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Recomecar() {
  const topicos = [
    {
      id: 1,
      slug: "recomecar-apos-queda",
      title: "Recomeçar após uma queda",
      description: "Passos práticos e espirituais para levantar-se e seguir em frente.",
    },
    {
      id: 2,
      slug: "conversao-e-renovacao",
      title: "Conversão e renovação",
      description: "Reflexões e orientações para uma mudança de vida sustentada.",
    },
    {
      id: 3,
      slug: "comunidade-e-apoio",
      title: "Comunidade e apoio",
      description: "Como encontrar e construir redes de apoio na fé.",
    },
    {
      id: 4,
      slug: "roteiros-praticos",
      title: "Roteiros práticos",
      description: "Exercícios, orações e pequenas metas para recomeços reais.",
    },
  ];

  const desafio7Dias = [
    { day: 1, title: "Silêncio e Oração", action: "Reserve 5 minutos para uma oração breve agradecendo e pedindo forças." },
    { day: 2, title: "Leitura Curta", action: "Leia um trecho breve da Escritura ou meditação (5–10 minutos)." },
    { day: 3, title: "Ação de Bondade", action: "Pratique um gesto de bondade com alguém (mensagem, ajuda, escuta)." },
    { day: 4, title: "Confissão de Falhas", action: "Reconheça uma dificuldade e peça perdão a Deus ou a alguém." },
    { day: 5, title: "Roteiro Prático", action: "Defina três pequenas metas diárias para a semana seguinte." },
    { day: 6, title: "Comunidade", action: "Participe ou contacte alguém da comunidade para apoio." },
    { day: 7, title: "Gratidão e Plano", action: "Escreva 3 coisas pelas quais é grato e um pequeno plano de continuidade." },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-[#2A4D69] mb-6">
          Recomeçar
        </h1>
        <p className="text-gray-700 max-w-prose mb-8">
          Conteúdos e recursos para quem precisa dar um novo começo na vida de fé.
        </p>

        <div className="grid gap-6 sm:grid-cols-2">
          {topicos.map((t) => (
            <article
              key={t.id}
              className="p-6 rounded-lg shadow-sm bg-[#F9FAFB] border border-gray-200"
            >
              <h2 className="text-xl font-semibold text-[#2A4D69] mb-2">
                {t.title}
              </h2>
              <p className="text-gray-700 mb-4">{t.description}</p>
              <Link
                to={`/${t.slug}`}
                className="inline-block px-4 py-2 bg-[#2A4D69] text-white rounded hover:opacity-90"
              >
                Ler mais
              </Link>
            </article>
          ))}
        </div>

        {/* seção substituída: Desafio de 7 dias */}
        <section className="mt-12">
          <h3 className="text-2xl font-semibold text-[#2A4D69] mb-3">Desafio de 7 Dias</h3>
          <p className="text-gray-700 mb-6 max-w-prose">
            Um pequeno plano diário para retomar o ritmo espiritual com passos simples e práticos.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {desafio7Dias.map((d) => (
              <div key={d.day} className="p-4 bg-[#EFF6FF] rounded border border-gray-200">
                <div className="flex items-baseline justify-between mb-2">
                  <h4 className="text-lg font-medium text-[#2A4D69]">Dia {d.day}</h4>
                  <span className="text-sm text-gray-500">{d.title}</span>
                </div>
                <p className="text-gray-700 mb-3">{d.action}</p>
                <button className="px-3 py-1 bg-[#2A4D69] text-white rounded text-sm">Marcar como feito</button>
              </div>
            ))}
          </div>

          <p className="text-sm text-gray-600 mt-6">
            Dica: repita o ciclo ou adapte as ações conforme sua rotina. Quer que eu gere uma página separada para cada dia?
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}