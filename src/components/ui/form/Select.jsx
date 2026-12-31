export default function Select({ label, name, value, onChange, options = [], accent = false }) {
  return (
    <div className="flex w-full flex-col gap-1 sm:gap-2">
      {label && (
        <label className="text-xs font-medium text-gray-900 sm:text-sm md:text-base">
          {label}
        </label>
      )}
      <select
        name={name}
        value={value}
        onChange={onChange}
        className={`h-8 sm:h-11 w-full rounded-md sm:rounded-lg border border-gray-300 bg-white px-2.5 sm:px-4 text-xs outline-none transition focus:border-[#dc003d] focus:ring-2 focus:ring-[#dc003d]/15 sm:text-base ${
          accent ? "font-semibold text-[#dc002b]" : "font-normal text-gray-800"
        }`}
      >
        {options.map((opt) => (
          <option key={opt} value={opt} className="text-gray-800">
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}