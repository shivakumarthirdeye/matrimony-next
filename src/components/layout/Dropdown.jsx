// src/components/layout/Dropdown.jsx
"use client";

import { useState, useRef, useEffect } from "react";

export default function Dropdown({ label, items, onSelect }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className="relative z-50 border-b border-white/10 md:border-none">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 text-[11px] md:text-[10px] font-medium text-white max-md:py-2 focus:outline-none w-full text-left justify-between md:justify-start"
      >
        {label}
        <span className={`text-[8px] transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}>
          ▼
        </span>
      </button>

      {isOpen && (
        <div className="absolute left-0 mt-2 min-w-[120px] rounded-md border bg-white text-black shadow-lg md:top-full max-md:left-auto max-md:right-0">
          <div className="py-1 max-h-[200px] overflow-y-auto">
            {items.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  if (onSelect) onSelect(item);
                  setIsOpen(false);
                }}
                className="block w-full px-4 py-2 text-left text-xs hover:bg-gray-100"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}