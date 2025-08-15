export default function SearchBar({ search, setSearch }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search products"
        className="w-full md:w-1/2 border rounded-md px-3 py-2 text-sm"
        aria-label="Search products"
      />
    </div>
  );
}
