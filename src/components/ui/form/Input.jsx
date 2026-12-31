export default function Input({
  label,
  type = "text",
  placeholder,
  value,
  name,
  onChange,
  accent = false,
  prefix,
  required = false,
  error = false,
  ...inputProps
}) {
  return (
    <div className="flex w-full flex-col gap-1 sm:gap-2">
      {label && (
        <label className="text-xs font-medium text-gray-900 sm:text-sm md:text-base">
          {label}
          {required ? <span className="ml-0.5 text-red-600">*</span> : null}
        </label>
      )}
      <div
        className={`flex h-8 sm:h-11 w-full items-center rounded-md sm:rounded-lg border bg-white px-2.5 sm:px-4 transition focus-within:border-[#dc003d] focus-within:ring-2 focus-within:ring-[#dc003d]/15 ${
          error ? "border-red-500 ring-2 ring-red-500/15" : "border-gray-300"
        } ${
          prefix ? "gap-1.5 sm:gap-2" : ""
        }`}
      >
        {prefix && (
          <span className="shrink-0 text-xs font-semibold text-[#dc002b] sm:text-base">
            {prefix}
          </span>
        )}
        <input
          {...inputProps}
          aria-invalid={error ? true : undefined}
          aria-required={required ? true : undefined}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`h-full w-full min-w-0 border-none bg-transparent p-0 text-xs outline-none focus:ring-0 sm:text-base ${
            accent
              ? "font-semibold text-[#dc002b] placeholder:font-semibold placeholder:text-gray-400"
              : "font-normal text-gray-800 placeholder:font-normal placeholder:text-gray-400"
          }`}
        />
      </div>
    </div>
  );
}