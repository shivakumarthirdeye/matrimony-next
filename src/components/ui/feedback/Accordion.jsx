"use client";

import { useState } from "react";

export default function Accordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <div key={idx} className="border rounded-lg">
          
          <button
            className="w-full text-left p-4 font-medium"
            onClick={() =>
              setOpenIndex(openIndex === idx ? null : idx)
            }
          >
            {item.q}
          </button>

          {openIndex === idx && (
            <div className="p-4 pt-0 text-sm text-gray-600">
              {item.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}