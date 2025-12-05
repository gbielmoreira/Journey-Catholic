import React, { useMemo, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CardSanto from "../components/CardSanto";

const mockSantos = [
  {
    id: 1,
    name: "São Francisco de Assis",
    subtitle: "Padroeiro dos animais e do meio ambiente",
    feast: "4 de outubro",
    country: "Itália",
    century: 12,
    vocation: "Padre",
    img: null,
  },
  {
    id: 2,
    name: "Santa Teresa de Ávila",
    subtitle: "Mística e doutora da Igreja",
    feast: "15 de outubro",
    country: "Espanha",
    century: 16,
    vocation: "Freira",
    img: null,
  },
  {
    id: 3,
    name: "São João Paulo II",
    subtitle: "Papa que marcou o século XX",
    feast: "22 de outubro",
    country: "Polônia",
    century: 20,
    vocation: "Papa",
    img: null,
  },
  {
    id: 4,
    name: "Santa Luzia",
    subtitle: "Mártir e protetora da visão",
    feast: "13 de dezembro",
    country: "Itália",
    century: 3,
    vocation: "Mártir",
    img: null,
  },
  // adicione quantos mocks quiser
];

export default function Santos() {
  const [query, setQuery] = useState("");
  const [vocationFilter, setVocationFilter] = useState("all");
  const [centuryFilter, setCenturyFilter] = useState("all");

  const vocations = useMemo(
    () => ["all", ...Array.from(new Set(mockSantos.map((s) => s.vocation)))],
    []
  );
  const centuries = useMemo(
    () => ["all", ...Array.from(new Set(mockSantos.map((s) => s.century)))],
    []
  );

  const filtered = mockSantos.filter((s) => {
    const matchesQuery =
      query.trim() === "" ||
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      (s.subtitle && s.subtitle.toLowerCase().includes(query.toLowerCase()));
    const matchesVocation = vocationFilter === "all" || s.vocation === vocationFilter;
    const matchesCentury = centuryFilter === "all" || String(s.century) === String(centuryFilter);
    return matchesQuery && matchesVocation && matchesCentury;
  });

  // Santo do dia (mock: pega o primeiro por enquanto)
  const santoDoDia = mockSantos[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Header />

      <main className="flex-grow">
        {/* Banner / Santo do Dia */}
        <section className="relative">
          <img
            src="/src/assets/banner-santos.jpg"
            alt="Santo do Dia"
            className="w-full h-72 object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center">
            <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="text-white max-w-2xl">
                <h2 className="text-3xl md:text-4xl font-bold text-[#F4D35E]">
                  Santo do Dia
                </h2>
                <p className="mt-2 text-lg">{santoDoDia?.name}</p>
                <p className="mt-1 text-sm text-white/80">{santoDoDia?.subtitle}</p>
                <div className="mt-4">
                  <button className="px-4 py-2 bg-[#FF6B6B] rounded text-white font-semibold hover:bg-[#FF4C4C]">
                    Ver Biografia
                  </button>
                </div>
              </div>

              {/* Mini-info */}
              <div className="mt-6 md:mt-0">
                <div className="bg-white/10 rounded p-4 text-white text-sm">
                  <div>Festa: {santoDoDia?.feast}</div>
                  <div>País: {santoDoDia?.country}</div>
                  <div>Século: {santoDoDia?.century}º</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Busca e Filtros */}
        <section className="py-8 container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex-1">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar santo, título ou palavra-chave..."
                className="w-full border rounded px-4 py-2"
              />
            </div>

            <div className="flex gap-3 items-center">
              <select
                value={vocationFilter}
                onChange={(e) => setVocationFilter(e.target.value)}
                className="border rounded px-3 py-2"
              >
                {vocations.map((v) => (
                  <option key={v} value={v}>
                    {v === "all" ? "Todas vocações" : v}
                  </option>
                ))}
              </select>

              <select
                value={centuryFilter}
                onChange={(e) => setCenturyFilter(e.target.value)}
                className="border rounded px-3 py-2"
              >
                {centuries.map((c) => (
                  <option key={c} value={c}>
                    {c === "all" ? "Todos os séculos" : `${c}º s.`}
                  </option>
                ))}
              </select>

              <button
                onClick={() => {
                  setQuery("");
                  setVocationFilter("all");
                  setCenturyFilter("all");
                }}
                className="px-4 py-2 bg-[#A8E6CF] text-[#2A4D69] rounded font-medium"
              >
                Limpar
              </button>
            </div>
          </div>
        </section>

        {/* Grid de Santos */}
        <section className="py-6 container mx-auto px-4">
          <h3 className="text-2xl font-bold text-[#2A4D69] mb-4">Lista de Santos</h3>

          {filtered.length === 0 ? (
            <div className="text-gray-600">Nenhum santo encontrado.</div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filtered.map((s) => (
                <CardSanto
                  key={s.id}
                  id={s.id}
                  name={s.name}
                  subtitle={s.subtitle}
                  img={s.img}
                  feast={s.feast}
                  country={s.country}
                  century={s.century}
                />
              ))}
            </div>
          )}
        </section>

        {/* Linha do tempo (placeholder) */}
        <section className="py-12 bg-[#F4F4F4]">
          <div className="container mx-auto px-4">
            <h3 className="text-2xl font-bold text-[#2A4D69] mb-6">Linha do Tempo</h3>

            <div className="flex gap-4 overflow-x-auto py-4">
              <div className="min-w-[220px] bg-white p-4 rounded shadow">
                <div className="text-sm text-gray-500">séc. III</div>
                <div className="font-semibold mt-2">Nascimentos e mártires</div>
              </div>

              <div className="min-w-[220px] bg-white p-4 rounded shadow">
                <div className="text-sm text-gray-500">séc. XII</div>
                <div className="font-semibold mt-2">Movimentos monásticos</div>
              </div>

              <div className="min-w-[220px] bg-white p-4 rounded shadow">
                <div className="text-sm text-gray-500">séc. XVI</div>
                <div className="font-semibold mt-2">Reforma e espiritualidade</div>
              </div>

              <div className="min-w-[220px] bg-white p-4 rounded shadow">
                <div className="text-sm text-gray-500">séc. XX</div>
                <div className="font-semibold mt-2">Papados e movimentos modernos</div>
              </div>
            </div>
          </div>
        </section>

        {/* Quiz CTA */}
        <section className="py-12 container mx-auto px-4">
          <div className="bg-[#6EC1E4] rounded-lg p-6 flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h4 className="text-2xl font-bold text-[#2A4D69]">Quiz: Qual santo você conhece?</h4>
              <p className="mt-2 text-[#2A4D69]">Teste seus conhecimentos sobre os santos e aprenda enquanto se diverte.</p>
            </div>
            <div className="mt-4 md:mt-0">
              <a href="/quiz" className="px-5 py-2 bg-[#FF6B6B] text-white rounded font-semibold hover:bg-[#FF4C4C]">
                Fazer Quiz
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
