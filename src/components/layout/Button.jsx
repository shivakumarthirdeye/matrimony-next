export default function Button({ children, onClick, variant = "outline" }) {
  const baseStyles = "rounded px-4 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 w-full md:w-auto text-center text-[14px] md:text-[16px] h-[40px] md:h-[48px]";
  
  const variants = {
    outline: "border border-white text-white hover:bg-red-500",
    solid: "bg-white text-[#dc1739] hover:bg-gray-100",
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${baseStyles} ${variants[variant] || variants.outline}`}
    >
      {children}
    </button>
  );
}