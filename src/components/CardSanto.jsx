import React from "react";
import { Link } from "react-router-dom";

export default function CardSanto({
  id, // ⚠️ adiciona o id
  name,
  subtitle,
  img,
  feast,
  country,
  century,
}) {
  return (
    <Link to={`/santos/${id}`}>
      <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1 cursor-pointer">
        {img ? (
          <img src={img} alt={name} className="w-full h-40 object-cover" />
        ) : (
          <div className="w-full h-40 bg-[#F4D35E] flex items-center justify-center">
            <span className="text-2xl font-bold text-[#2A4D69]">{name.charAt(0)}</span>
          </div>
        )}

        <div className="p-4">
          <h3 className="text-lg font-semibold text-[#2A4D69]">{name}</h3>
          {subtitle && <p className="text-sm text-gray-600 mb-2">{subtitle}</p>}
          <div className="text-xs text-gray-500 flex items-center justify-between">
            <span>Festa: {feast || "—"}</span>
            <span>{country || "—"}</span>
            <span>{century ? `${century}º s.` : "-"}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
