import { useState, useRef, useEffect } from "react";

export default function FilterCategory({ label, value, options = [], onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef();

  const handleToggle = () => setIsOpen((prev) => !prev);

  const handleSelect = (opt) => {
    onChange(label.toLowerCase().replace(/\s+/g, ""), opt);
    setIsOpen(false);
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={wrapperRef} className="border-b border-gray-300 w-full">
      <button
        onClick={handleToggle}
        className="w-full px-4 py-3 flex flex-col items-start cursor-pointer text-gray-900 focus:outline-none"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <div className="flex justify-between w-full items-center">
          <span className="text-[14px] md:text-sm font-medium">{label}</span>
          <i className={`pi ${isOpen ? "pi-chevron-up" : "pi-chevron-down"} text-gray-500 text-sm`} />
        </div>
        <span className="text-[13px] md:text-sm text-gray-600 mt-1 truncate max-w-full">
          {value}
        </span>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <ul
          className="mt-1 max-h-48 overflow-auto bg-white border border-gray-300 rounded shadow-md z-50 text-sm w-full"
          role="listbox"
          tabIndex={-1}
        >
          {options.map((opt) => (
            <li
              key={opt}
              onClick={() => handleSelect(opt)}
              className={`cursor-pointer px-4 py-2 text-[13px] md:text-sm ${
                opt === value ? "font-semibold text-blue-600" : "text-gray-700"
              } hover:bg-gray-100`}
              role="option"
              aria-selected={opt === value}
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
