import { useState, useRef, useEffect } from "react";

export default function Dropdown({ value, onChange, options }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef();

  const toggleOpen = () => setIsOpen((prev) => !prev);

  const handleSelect = (val) => {
    onChange(val);
    setIsOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Get label for current value and uppercase it
  const selectedLabel =
    options.find((opt) => opt.value === value)?.label.toUpperCase() || "SELECT";

  return (
    <div className="relative w-44 text-gray-700" ref={ref}>
      <button
        type="button"
        className="w-full flex justify-between items-center cursor-pointer font-semibold uppercase text-sm focus:outline-none"
        onClick={toggleOpen}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span>{selectedLabel}</span>
        <i className={`pi ${isOpen ? "pi-chevron-up" : "pi-chevron-down"} text-gray-500`} />
      </button>

      {isOpen && (
        <ul
          className="absolute z-20 mt-1 w-full bg-white border border-gray-300 rounded shadow max-h-48 overflow-auto"
          role="listbox"
          tabIndex={-1}
        >
          {options.map((opt) => (
            <li
              key={opt.value}
              className={`px-3 py-2 text-sm cursor-pointer ${
                opt.value === value
                  ? "bg-blue-100 font-semibold text-blue-700"
                  : "hover:bg-gray-100"
              }`}
              role="option"
              aria-selected={opt.value === value}
              onClick={() => handleSelect(opt.value)}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
