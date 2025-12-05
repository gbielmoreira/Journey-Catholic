import React from "react";

export default function CardCurso({ title, description, bgColor, textColor }) {
  return (
    <div
      className={`rounded-lg p-6 text-center hover:shadow-lg transition cursor-pointer ${bgColor} ${textColor}`}
    >
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-sm">{description}</p>
    </div>
  );
}
