import FilterCategory from './FilterCategory';
import { FILTER_SECTIONS } from '@/constants/filters';
import FilterCheckbox from './ilterCheckbox';

export default function FilterSidebar({ filters, onChange, isVisible = true }) {
  return (
    <aside
      className={`
        fixed sm:static top-0 left-0 h-full sm:h-auto z-30 bg-white sm:bg-transparent 
        w-72 sm:w-72 shrink-0 px-4 sm:px-0 py-6 sm:py-0
        transition-transform duration-300 ease-in-out
        ${isVisible ? 'translate-x-0' : '-translate-x-full'}
        sm:translate-x-0
      `}
    >
      <div className="sticky top-0">
        <div className="border-b border-gray-200 py-3">
          <FilterCheckbox
            id="customizable"
            label="Customizable"
            checked={!!filters.customizable}
            onChange={onChange}
          />
        </div>

        <div className="space-y-1">
          {FILTER_SECTIONS.filter((s) => s.id !== 'customizable').map((section) => (
            <FilterCategory
              key={section.id}
              label={section.label}
              value={filters[section.id] || section.options?.[0] || 'All'}
              options={section.options || []}
              onChange={(id, val) => onChange(section.id, val)}
            />
          ))}
        </div>
      </div>
    </aside>
  );
}

