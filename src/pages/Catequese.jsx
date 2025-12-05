import Header from "../components/Header";
import Footer from "../components/Footer";
import CardCurso from "../components/CardCurso";

export default function Catequese() {
  const cursos = [
    {
      title: "Teologia Básica",
      description: "Aprenda os fundamentos da fé católica de forma clara.",
      bgColor: "bg-[#6EC1E4]",
      textColor: "text-white",
    },
    {
      title: "Estudos Bíblicos",
      description: "Aprofunde-se nas Escrituras e compreenda seus ensinamentos.",
      bgColor: "bg-[#A8E6CF]",
      textColor: "text-gray-700",
    },
    {
      title: "Liturgia e Sacramentos",
      description: "Entenda a prática litúrgica e os sacramentos da Igreja.",
      bgColor: "bg-[#F4D35E]",
      textColor: "text-gray-800",
    },
    {
      title: "Módulos Catequéticos",
      description: "Atividades e estudos para crianças, jovens e adultos.",
      bgColor: "bg-[#FF6B6B]",
      textColor: "text-white",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Header />

      <main className="flex-grow">

        {/* Grid de Cursos / Módulos */}
        <section className="py-12 container mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#2A4D69] mb-8">
            Cursos e Módulos
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cursos.map((curso, index) => (
              <CardCurso
                key={index}
                title={curso.title}
                description={curso.description}
                bgColor={curso.bgColor}
                textColor={curso.textColor}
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
              <li>Vídeo-aulas interativas</li>
              <li>Progresso e certificados</li>
              <li>Provas e exercícios interativos</li>
              <li>Fórum para dúvidas e discussões</li>
              <li>Área do catequista e biblioteca pesquisável</li>
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
