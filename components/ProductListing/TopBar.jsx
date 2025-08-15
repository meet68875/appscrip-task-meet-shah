import Dropdown from "@/Common/Dropdown";
import { SORT_OPTIONS } from "@/constants/filters";

export default function TopBar({
  count,
  filters,
  onFilterChange,
  toggleSidebar,
  isSidebarVisible,
  categories,
}) {
  const categoryOptions = [
    { value: "All", label: "All" },
    ...categories.map((c) => ({ value: c, label: c })),
  ];

  return (
    <div className="mb-6 w-full">
      {/* === Desktop Layout === */}
      <div className="hidden sm:flex items-center justify-between border-b pb-4">
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-700">{count} ITEMS</span>
          <button
            className="text-xs underline text-gray-500"
            onClick={toggleSidebar}
          >
            {isSidebarVisible ? "HIDE FILTER" : "SHOW FILTER"}
          </button>
        </div>

        <div className="flex items-center gap-4">
          <Dropdown
            value={filters.category}
            onChange={(val) => onFilterChange("category", val)}
            options={categoryOptions}
          />
          <Dropdown
            value={filters.sort}
            onChange={(val) => onFilterChange("sort", val)}
            options={SORT_OPTIONS}
          />
        </div>
      </div>

      <div className="sm:hidden border border-gray-300 rounded-md overflow-hidden">
        <div className="grid grid-cols-2 divide-x divide-gray-300">
          {/* Filter Button */}
          <button
            className="text-xs text-gray-800 py-2 w-full flex items-center justify-center"
            onClick={toggleSidebar}
          >
            FILTER
          </button>

          <button
            className="text-xs text-gray-800 py-2 w-full flex items-center justify-center gap-1"
            onClick={() => onFilterChange("sort", filters.sort)}
          >
            RECOMMENDED
            <i className="pi pi-chevron-down text-gray-600 text-sm" />
          </button>
        </div>
      </div>
    </div>
  );
}
