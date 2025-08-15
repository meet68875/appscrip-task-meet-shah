export default function FilterCheckbox({ id, label, checked, onChange }) {
  return (
    <label className="flex items-center gap-2 text-sm text-gray-800 cursor-pointer select-none">
      <input
        type="checkbox"
        className="w-4 h-4 rounded border-gray-300"
        checked={checked}
        onChange={(e) => onChange(id, e.target.checked)}
        aria-label={label}
      />
      <span>{label}</span>
    </label>
  );
}
