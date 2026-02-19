import { useAppSelector, useAppDispatch } from '../app/hooks';
import { setSortBy, setSortDirection } from '../features/filters/filtersSlice';
import { selectSortBy, selectSortDirection } from '../features/filters/selectors';
import type { SortDirection } from '../types/common';

/** Sort options: alphabetical and price (handled entirely in Redux via filters slice) */
const SORT_OPTIONS: { value: string; label: string; sortBy: string; direction: SortDirection }[] = [
  { value: 'name-asc', label: 'Alphabetical (A–Z)', sortBy: 'name', direction: 'asc' },
  { value: 'name-desc', label: 'Alphabetical (Z–A)', sortBy: 'name', direction: 'desc' },
  { value: 'price-asc', label: 'Price (Low to High)', sortBy: 'price', direction: 'asc' },
  { value: 'price-desc', label: 'Price (High to Low)', sortBy: 'price', direction: 'desc' },
  { value: 'quantity-asc', label: 'Quantity (Low to High)', sortBy: 'quantity', direction: 'asc' },
  { value: 'quantity-desc', label: 'Quantity (High to Low)', sortBy: 'quantity', direction: 'desc' },
  { value: 'createdAt-desc', label: 'Date (Newest)', sortBy: 'createdAt', direction: 'desc' },
  { value: 'createdAt-asc', label: 'Date (Oldest)', sortBy: 'createdAt', direction: 'asc' },
];

function getCurrentValue(sortBy: string, sortDirection: SortDirection): string {
  const opt = SORT_OPTIONS.find((o) => o.sortBy === sortBy && o.direction === sortDirection);
  return opt?.value ?? 'name-asc';
}

export default function SortDropdown(): React.JSX.Element {
  const sortBy = useAppSelector(selectSortBy);
  const sortDirection = useAppSelector(selectSortDirection);
  const dispatch = useAppDispatch();

  const currentValue = getCurrentValue(sortBy, sortDirection);

  const handleChange = (value: string) => {
    const opt = SORT_OPTIONS.find((o) => o.value === value);
    if (opt) {
      dispatch(setSortBy(opt.sortBy));
      dispatch(setSortDirection(opt.direction));
    }
  };

  return (
    <select
      className="sort-dropdown-select"
      value={currentValue}
      onChange={(e) => handleChange(e.target.value)}
      aria-label="Sort products"
    >
      {SORT_OPTIONS.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
