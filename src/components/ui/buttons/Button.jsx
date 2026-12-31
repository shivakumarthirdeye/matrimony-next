// src/components/layout/Button.jsx
export default function Button({ children, onClick, variant = "outline" }) {
  const baseStyles = "h-[32px] md:h-[24px] rounded px-4 text-[11px] md:text-[10px] font-semibold transition-colors focus:outline-none";
  
  const variants = {
    outline: "border border-white text-white hover:bg-white/10",
    solid: "bg-white text-[#dc1739] hover:bg-gray-100",
  };

  return (
    <button 
      type="button" 
      onClick={onClick} 
      className={`${baseStyles} ${variants[variant]}`}
    >
      {children}
    </button>
  );
}