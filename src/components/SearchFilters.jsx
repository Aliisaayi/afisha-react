import { categories } from '../data/events.js';

export default function SearchFilters({ search, setSearch, category, setCategory, sort, setSort }) {
  return (
    <section className="filters">
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Найти мероприятие..."
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        {categories.map((item) => <option key={item} value={item}>{item}</option>)}
      </select>
      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="default">По умолчанию</option>
        <option value="cheap">Сначала дешевле</option>
        <option value="expensive">Сначала дороже</option>
      </select>
    </section>
  );
}
