export default function CasteCard({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`
        px-4 py-4 rounded-full text-sm border
        whitespace-nowrap transition
        ${
          active
            ? "bg-red-600 text-white border-red-600"
            : "bg-white hover:bg-red-60"
        }
      `}
    >
      {label}
    </button>
  );
}