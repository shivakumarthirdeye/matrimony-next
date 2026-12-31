export default function StoreButton({ label, icon }) {
  return (
    <button className="
      flex items-center gap-2
      bg-black text-white
      px-4 py-3 rounded-md
      hover:bg-gray-800
      transition
    ">
      <span>{icon}</span>
      <span className="text-sm">{label}</span>
    </button>
  );
}