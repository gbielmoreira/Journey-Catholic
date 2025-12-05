// src/pages/Santo.jsx
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const mockSantos = {
  1: {
    name: "São Francisco de Assis",
    subtitle: "Padroeiro dos animais e do meio ambiente",
    bio: "São Francisco nasceu em Assis, Itália, no século XII. É conhecido por seu amor à natureza e aos animais.",
  },
  2: {
    name: "Santa Teresa de Ávila",
    subtitle: "Mística e doutora da Igreja",
    bio: "Santa Teresa foi uma freira carmelita do século XVI, conhecida por sua vida de oração e escritos espirituais.",
  },
  3: {
    name: "São João Paulo II",
    subtitle: "Papa que marcou o século XX",
    bio: "Papa que conduziu a Igreja Católica durante o século XX e foi reconhecido por suas viagens e ensinamentos.",
  },
  4: {
    name: "Santa Luzia",
    subtitle: "Mártir e protetora da visão",
    bio: "Santa Luzia é conhecida por sua fé e martírio, sendo protetora da visão.",
  },
};

export default function Santo() {
  const { id } = useParams();
  const santo = mockSantos[id] || {
    name: "Santo não encontrado",
    subtitle: "",
    bio: "Este santo ainda não possui informações cadastradas.",
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-[#2A4D69]">{santo.name}</h1>
        <h2 className="text-xl text-[#6EC1E4] mt-2">{santo.subtitle}</h2>
        <p className="mt-4 text-gray-700">{santo.bio}</p>
      </main>
      <Footer />
    </div>
  );
}
