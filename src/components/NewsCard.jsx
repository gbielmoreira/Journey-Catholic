export default function NewsCard({ title, summary }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-xl transition transform hover:-translate-y-1">
      <h3 className="text-xl font-semibold text-[#2A4D69] mb-2">{title}</h3>
      <p className="text-gray-700 text-sm">{summary}</p>
    </div>
  );
}
