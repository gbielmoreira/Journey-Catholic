import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function PedidosDeOracao() {
  const [nome, setNome] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [status, setStatus] = useState(null); // {type: 'success'|'error', text: string}

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nome.trim() || !mensagem.trim()) {
      setStatus({ type: "error", text: "Preencha nome e mensagem." });
      return;
    }

    // Substitua por envio real (fetch/axios) se desejar
    console.log("Pedido enviado:", { nome, mensagem });
    setStatus({ type: "success", text: "Pedido enviado. Obrigado!" });
    setNome("");
    setMensagem("");
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-[#2A4D69] mb-4">
          Pedidos de Oração
        </h1>
        <p className="text-gray-700 max-w-prose mb-8">
          Envie seu pedido e a comunidade orará por você. Campos obrigatórios: nome e mensagem.
        </p>

        <form onSubmit={handleSubmit} className="max-w-2xl bg-[#F9FAFB] p-6 rounded-lg shadow-sm border border-gray-200">
          {status && (
            <div
              className={`mb-4 p-3 rounded text-sm ${
                status.type === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
              }`}
              role="status"
            >
              {status.text}
            </div>
          )}

          <div className="mb-4">
            <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-1">
              Nome
            </label>
            <input
              id="nome"
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#2A4D69]"
              placeholder="Seu nome"
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="mensagem" className="block text-sm font-medium text-gray-700 mb-1">
              Pedido / Mensagem
            </label>
            <textarea
              id="mensagem"
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
              rows={6}
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#2A4D69]"
              placeholder="Escreva seu pedido de oração..."
              required
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="px-4 py-2 bg-[#2A4D69] text-white rounded hover:opacity-90"
            >
              Enviar pedido
            </button>
            <button
              type="button"
              onClick={() => { setNome(""); setMensagem(""); setStatus(null); }}
              className="px-3 py-2 border rounded text-sm"
            >
              Limpar
            </button>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  );
}