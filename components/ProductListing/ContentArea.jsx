import ProductGrid from "@/Products/ProductGrid";
import FilterSidebar from "../Filters/FilterSidebar";
import SearchBar from "./SearchBar";

export default function ContentArea({
  isSidebarVisible,
  filters,
  onFilterChange,
  search,
  setSearch,
  products,
}) {
  return (
    <div className="relative flex flex-col sm:flex-row gap-6 sm:gap-8 w-full">
      {/* Sidebar */}
      {(isSidebarVisible || typeof window === 'undefined') && (
         <div className="hidden sm:block">
        <FilterSidebar
          filters={filters}
          onChange={onFilterChange}
          isVisible={isSidebarVisible}
        />
      </div>
      )}

      {/* Main content */}
      <div className="flex-1 w-full">
        <SearchBar search={search} setSearch={setSearch} />
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
