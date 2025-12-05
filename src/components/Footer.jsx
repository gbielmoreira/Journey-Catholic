export default function Footer() {
  return (
    <footer className="bg-[#6EC1E4] text-white mt-12">
      <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row justify-between items-center">
        <p className="text-2xl font-bold">
          <h1>Journey Catholic</h1>
        </p>

        {/* Informações de copyright */}
        <p className="text-sm text-white/80">
          © {new Date().getFullYear()} Journey Catholic. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
