export default function ProductTag({ type }) {
  if (!type) return null;
  const text = type === 'new' ? 'NEW PRODUCT' : type === 'oos' ? 'OUT OF STOCK' : type;
  const style =
    type === 'oos'
      ? 'bg-gray-900 text-white'
      : 'bg-white text-gray-900 border';

  return (
    <span
      className={`px-2 py-1 text-[10px] font-semibold rounded ${style}`}
      aria-label={text}
    >
      {text}
    </span>
  );
}
