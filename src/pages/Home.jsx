import Header from "../components/Header";
import Footer from "../components/Footer";
import bannerImg from "../assets/banner.png";
import NewsSection from "../components/NewsSection";
import useLiturgiaDoDia from "../hooks/useLiturgiaDoDia";

export default function Home() {
  const { liturgia, loading, error } = useLiturgiaDoDia();

  return (
    <div className="min-h-screen bg-[#FFFFFF] flex flex-col">
      <Header />

      {/* Banner principal */}
      <section className="relative">
        <img
          src={bannerImg}
          alt="Oração do dia"
          className="w-full h-96 object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
          <div className="text-center px-4">
            <h2 className="text-4xl font-bold text-[#F4D35E] mb-4">
              Oração do Dia
            </h2>
            <p className="text-white text-lg md:text-xl">
              "Senhor, ilumina meu coração e guia meus passos hoje..."
            </p>
            <button className="mt-6 px-6 py-2 bg-[#FF6B6B] text-white font-semibold rounded hover:bg-[#FF4C4C] transition">
              Ler Meditação Completa
            </button>
          </div>
        </div>
      </section>

      {/* Liturgia do Dia */}
      {loading && <p className="text-center mt-6">Carregando liturgia do dia...</p>}
      {error && <p className="text-center mt-6 text-red-500">Erro ao carregar a liturgia do dia.</p>}
      {liturgia && (
        <section className="px-6 py-10 max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">Evangelho do Dia</h2>
          <div className="bg-white shadow-lg rounded-xl p-6 border">
            <p className="text-gray-700 mb-4">{liturgia.leituras.evangelho[0].referencia}</p>
            <p className="text-gray-700 mb-4">{liturgia.leituras.evangelho[0].titulo}</p>
            <p className="text-gray-600">{liturgia.leituras.evangelho[0].texto}</p>
            <button className="mt-4 px-4 py-2 bg-[#FF6B6B] text-white rounded-lg hover:bg-[#E95353]">
              Ler Evangelho Completo
            </button>
          </div>
        </section>
      )}

      {/* Bloco de notícias */}
      <NewsSection />

      {/* Meditações */}
      <section className="px-6 py-10 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-4 text-gray-800">Meditações</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {/* Escrita */}
          <div className="p-6 border shadow rounded-xl bg-white">
            <h3 className="text-xl font-semibold mb-2">Meditação Escrita</h3>
            <p className="text-gray-600">
              Encontre um momento de silêncio e permita que Deus fale ao seu coração...
            </p>
            <button className="mt-3 px-4 py-2 bg-[#4ECDC4] text-white rounded-lg hover:bg-[#3AB6AE]">
              Ler Meditação
            </button>
          </div>

          {/* Áudio */}
          <div className="p-6 border shadow rounded-xl bg-white">
            <h3 className="text-xl font-semibold mb-2">Meditação em Áudio</h3>
            <audio controls className="w-full mb-3">
              <source src="/audio/meditacao.mp3" type="audio/mpeg" />
            </audio>
            <button className="px-4 py-2 bg-[#4ECDC4] text-white rounded-lg hover:bg-[#3AB6AE]">
              Ouvir Mais Áudios
            </button>
          </div>
        </div>
      </section>

      {/* Salmos & Frases */}
      <section className="px-6 py-10 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">
          Salmos & Frases Inspiradoras
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            "“O Senhor é meu pastor e nada me faltará.” – Sl 23",
            "“Tudo posso naquele que me fortalece.” – Fl 4,13",
            "“Entrega teu caminho ao Senhor...” – Sl 37",
          ].map((text, i) => (
            <div key={i} className="p-4 border rounded-xl bg-gray-50 shadow">
              <p className="italic text-gray-700">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Artigos */}
      <section className="px-6 py-10 max-w-6xl mx-auto">
        <div className="flex justify-between mb-4">
          <h2 className="text-3xl font-bold text-gray-800">Artigos Recentes</h2>
          <a href="#" className="text-[#FF6B6B] font-medium hover:underline">
            Ver todos
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((item) => (
            <div key={item} className="p-6 bg-white border shadow rounded-xl">
              <h3 className="text-xl font-semibold">Título do Artigo {item}</h3>
              <p className="text-gray-600 mt-3">
                Pequena descrição sobre o conteúdo bíblico ou teológico...
              </p>
              <button className="mt-4 px-3 py-2 bg-[#1A73E8] text-white rounded-lg">
                Ler Artigo
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Vídeos & Podcasts */}
      <section className="px-6 py-10 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-4 text-gray-800">Vídeos & Podcasts</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <iframe
            className="w-full h-64 rounded-xl shadow"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            allowFullScreen
          ></iframe>

          <div className="p-6 bg-white border shadow rounded-xl">
            <h3 className="text-xl font-semibold mb-2">Podcast da Semana</h3>
            <audio controls className="w-full">
              <source src="/audio/podcast.mp3" type="audio/mpeg" />
            </audio>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}