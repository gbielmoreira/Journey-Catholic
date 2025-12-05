import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Quiz() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] flex flex-col">
      <Header />

      {/* Conteúdo principal */}
      <main className="flex-grow container mx-auto px-4 py-10">
        <h1 className="text-3xl md:text-4xl font-bold text-[#2A4D69] mb-6 text-center">
          Quiz Católico
        </h1>

        <p className="text-lg text-gray-700 text-center max-w-2xl mx-auto mb-10">
          Teste seus conhecimentos sobre a fé, santos, Bíblia e tradições da
          Igreja. Em breve, você poderá responder perguntas e acompanhar sua evolução!
        </p>

        {/* Card informativo */}
        <div className="bg-[#A8E6CF] shadow-lg rounded-xl p-6 max-w-xl mx-auto text-center">
          <h2 className="text-2xl font-semibold text-[#2A4D69] mb-3">
            Modo de Funcionamento (em breve)
          </h2>

          <ul className="text-left space-y-3 text-gray-800">
            <li>✔ Perguntas de múltipla escolha</li>
            <li>✔ Pontuação automática</li>
            <li>✔ Ranking semanal</li>
            <li>✔ Explicações após cada resposta</li>
            <li>✔ Níveis: básico, intermediário e avançado</li>
          </ul>

          <button className="mt-8 px-6 py-3 bg-[#FF6B6B] text-white rounded-lg font-semibold hover:bg-[#FF4C4C] transition">
            Começar Quiz
          </button>
        </div>
      </main>

      <Footer />
    </div>
  );
}
