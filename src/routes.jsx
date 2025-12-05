import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Oracoes from "./pages/Oracoes";
import Catequese from "./pages/Catequese";
import Santos from "./pages/Santos";
import Quiz from "./pages/Quiz";
import Santo from "./pages/Santo";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/oracoes" element={<Oracoes />} />
        <Route path="/catequese" element={<Catequese />} />
        <Route path="/santos" element={<Santos />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/santos/:id" element={<Santo />} />
      </Routes>
    </BrowserRouter>
  );
}
