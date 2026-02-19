import { useAppSelector, useAppDispatch } from '../app/hooks';
import { setSearch } from '../features/filters/filtersSlice';
import { selectSearch } from '../features/filters/selectors';

export default function SearchBar(): React.JSX.Element {
  const search = useAppSelector(selectSearch);
  const dispatch = useAppDispatch();

  return (
    <input
      type="search"
      className="search-bar"
      placeholder="Search Product"
      value={search}
      onChange={(e) => dispatch(setSearch(e.target.value))}
      aria-label="Search products"
    />
  );
}
