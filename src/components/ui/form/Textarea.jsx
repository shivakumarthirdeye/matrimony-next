export default function Textarea({
  label,
  value,
  onChange,
  placeholder,
}) {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && (
        <label className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="
          border border-gray-300 rounded-md px-3 py-2 min-h-[100px]
          focus:ring-2 focus:ring-red-400
        "
      />
    </div>
  );
}