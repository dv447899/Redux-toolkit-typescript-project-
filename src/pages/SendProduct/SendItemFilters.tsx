import { useState } from 'react';

export interface SendItemFilterState {
  categories: string[];
  priceMin: number;
  priceMax: number;
  vendors: string[];
}

const DEFAULT_PRICE_MAX = 8000;

interface SendItemFiltersProps {
  categories: string[];
  vendors: string[];
  filter: SendItemFilterState;
  onFilterChange: (filter: SendItemFilterState) => void;
}

const CollapseIcon = ({ open }: { open: boolean }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ transform: open ? 'rotate(180deg)' : 'rotate(0)' }}>
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

export default function SendItemFilters({
  categories,
  vendors,
  filter,
  onFilterChange,
}: SendItemFiltersProps): React.JSX.Element {
  const [categoriesOpen, setCategoriesOpen] = useState(true);
  const [priceOpen, setPriceOpen] = useState(true);
  const [vendorsOpen, setVendorsOpen] = useState(true);
  const [categoriesShowAll, setCategoriesShowAll] = useState(false);
  const [vendorsShowAll, setVendorsShowAll] = useState(false);

  const visibleCategories = categoriesShowAll ? categories : categories.slice(0, 8);
  const visibleVendors = vendorsShowAll ? vendors : vendors.slice(0, 8);
  const categoriesMore = categories.length > 8 ? categories.length - 8 : 0;
  const vendorsMore = vendors.length > 8 ? vendors.length - 8 : 0;

  const toggleCategory = (cat: string) => {
    const next = filter.categories.includes(cat)
      ? filter.categories.filter((c) => c !== cat)
      : [...filter.categories, cat];
    onFilterChange({ ...filter, categories: next });
  };

  const toggleVendor = (v: string) => {
    const next = filter.vendors.includes(v)
      ? filter.vendors.filter((x) => x !== v)
      : [...filter.vendors, v];
    onFilterChange({ ...filter, vendors: next });
  };

  const clearAll = () => {
    onFilterChange({
      categories: [],
      priceMin: 0,
      priceMax: DEFAULT_PRICE_MAX,
      vendors: [],
    });
  };

  const hasActiveFilters =
    filter.categories.length > 0 ||
    filter.vendors.length > 0 ||
    filter.priceMin > 0 ||
    filter.priceMax < DEFAULT_PRICE_MAX;

  return (
    <aside className="send-item-filters">
      <div className="send-item-filters__head">
        <h3 className="send-item-filters__title">Filters</h3>
        {hasActiveFilters && (
          <button type="button" className="send-item-filters__clear" onClick={clearAll}>
            Clear All
          </button>
        )}
      </div>

      <div className="send-item-filters__section">
        <button
          type="button"
          className="send-item-filters__section-head"
          onClick={() => setCategoriesOpen(!categoriesOpen)}
        >
          <span>Categories</span>
          <CollapseIcon open={categoriesOpen} />
        </button>
        {categoriesOpen && (
          <div className="send-item-filters__section-body">
            {visibleCategories.map((name) => (
              <label key={name} className="send-item-filters__checkbox">
                <input
                  type="checkbox"
                  checked={filter.categories.includes(name)}
                  onChange={() => toggleCategory(name)}
                />
                <span>{name}</span>
              </label>
            ))}
            {categoriesMore > 0 && !categoriesShowAll && (
              <button
                type="button"
                className="send-item-filters__more"
                onClick={() => setCategoriesShowAll(true)}
              >
                +{categoriesMore} More
              </button>
            )}
          </div>
        )}
      </div>

      <div className="send-item-filters__section">
        <button
          type="button"
          className="send-item-filters__section-head"
          onClick={() => setPriceOpen(!priceOpen)}
        >
          <span>Price Range</span>
          <CollapseIcon open={priceOpen} />
        </button>
        {priceOpen && (
          <div className="send-item-filters__section-body">
            <div className="send-item-filters__range-inputs">
              <span className="send-item-filters__range-value">${filter.priceMin}</span>
              <span className="send-item-filters__range-value">${filter.priceMax}</span>
            </div>
            <div className="send-item-filters__range-wrap">
              <input
                type="range"
                min={0}
                max={DEFAULT_PRICE_MAX}
                step={100}
                value={filter.priceMin}
                onChange={(e) =>
                  onFilterChange({
                    ...filter,
                    priceMin: Math.min(Number(e.target.value), filter.priceMax - 100),
                  })
                }
                className="send-item-filters__range send-item-filters__range--min"
              />
              <input
                type="range"
                min={0}
                max={DEFAULT_PRICE_MAX}
                step={100}
                value={filter.priceMax}
                onChange={(e) =>
                  onFilterChange({
                    ...filter,
                    priceMax: Math.max(Number(e.target.value), filter.priceMin + 100),
                  })
                }
                className="send-item-filters__range send-item-filters__range--max"
              />
            </div>
          </div>
        )}
      </div>

      <div className="send-item-filters__section">
        <button
          type="button"
          className="send-item-filters__section-head"
          onClick={() => setVendorsOpen(!vendorsOpen)}
        >
          <span>Vendors</span>
          <CollapseIcon open={vendorsOpen} />
        </button>
        {vendorsOpen && (
          <div className="send-item-filters__section-body">
            {visibleVendors.map((name) => (
              <label key={name} className="send-item-filters__checkbox">
                <input
                  type="checkbox"
                  checked={filter.vendors.includes(name)}
                  onChange={() => toggleVendor(name)}
                />
                <span>{name}</span>
              </label>
            ))}
            {vendorsMore > 0 && !vendorsShowAll && (
              <button
                type="button"
                className="send-item-filters__more"
                onClick={() => setVendorsShowAll(true)}
              >
                +{vendorsMore} More
              </button>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
