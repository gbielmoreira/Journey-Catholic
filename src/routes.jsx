import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import FeNaVidaReal from "./pages/FeNaVidaReal";
import Recomecar from "./pages/Recomecar";
import PedidosDeOracao from "./pages/PedidosDeOracao";


export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fe-na-vida-real" element={<FeNaVidaReal />} />
        <Route path="/recomecar" element={<Recomecar />} />
        <Route path="/pedidos-de-oracao" element={<PedidosDeOracao />} />
      </Routes>
    </BrowserRouter>
  );
}
