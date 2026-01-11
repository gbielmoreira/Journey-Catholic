import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header  className="bg-gold text-siteText">
      <div className="container mx-auto flex justify-between items-center p-4">

        {/* Logo */}
        <h1 className="text-2xl font-bold">Journey Catholic</h1>

        {/* Botão Hambúrguer (somente no mobile) */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {/* Ícone */}
          {menuOpen ? (
            // X
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            // Hambúrguer
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
            </svg>
          )}
        </button>

        {/* Menu Desktop */}
        <nav className="hidden md:block">
          <ul className="flex space-x-6 text-lg">
            <li><a href="/" className="hover:text-[#F4D35E]">Home</a></li>
            <li><a href="/fe-na-vida-real" className="hover:text-[#F4D35E]">Fé na Vida Real</a></li>
            <li><a href="/recomecar" className="hover:text-[#F4D35E]">Recomeçar</a></li>
            <li><a href="/pedidos-de-oracao" className="hover:text-[#F4D35E]">Pedidos de Oração</a></li>
          </ul>
        </nav>
      </div>

      {/* Menu Mobile (abre quando clicar no hambúrguer) */}
      {menuOpen && (
        <nav className="md:hidden bg-[#6EC1E4] px-6 pb-4 bg-gold text-siteText">
          <ul className="flex flex-col space-y-4 text-lg">
            <li><a href="/" onClick={() => setMenuOpen(false)} className="hover:text-[#F4D35E]">Home</a></li>
            <li><a href="/fe-na-vida-real" onClick={() => setMenuOpen(false)} className="hover:text-[#F4D35E]">Fé na Vida Real</a></li>
            <li><a href="/recomecar" onClick={() => setMenuOpen(false)} className="hover:text-[#F4D35E]">Recomeçar</a></li>
            <li><a href="/pedidos-de-oracao" onClick={() => setMenuOpen(false)} className="hover:text-[#F4D35E]">Pedidos de Oração</a></li>
          </ul>
        </nav>
      )}
    </header>
  );
}
