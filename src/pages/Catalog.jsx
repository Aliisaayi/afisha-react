import { useMemo, useState } from 'react';
import EventCard from '../components/EventCard.jsx';
import SearchFilters from '../components/SearchFilters.jsx';
import { events } from '../data/events.js';

export default function Catalog() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Все');
  const [sort, setSort] = useState('default');

  const filteredEvents = useMemo(() => {
    return events
      .filter((event) => event.title.toLowerCase().includes(search.toLowerCase()))
      .filter((event) => category === 'Все' || event.category === category)
      .sort((a, b) => {
        if (sort === 'cheap') return a.price - b.price;
        if (sort === 'expensive') return b.price - a.price;
        return a.id - b.id;
      });
  }, [search, category, sort]);

  return (
    <section className="section">
      <h1>Каталог мероприятий</h1>
      <SearchFilters
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
      />
      <p className="counter">Найдено: {filteredEvents.length}</p>
      <div className="event-list">
        {filteredEvents.map((event) => (
          <EventCard
            key={event.id}
            event={event}
          />
        ))}
      </div>
    </section>
  );
}
