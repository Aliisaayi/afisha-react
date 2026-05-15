import { Link } from 'react-router-dom';
import EventCard from '../components/EventCard.jsx';
import { events, categories } from '../data/events.js';

export default function Home() {
  const popularEvents = events.filter((event) => event.price >= 1000).slice(0, 3);
  const featuredEvent = events[0];

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="tag">Афиша города</span>
          <h1>События рядом с тобой</h1>
          <p>Концерты, выставки, лекции и фестивали в удобном городском каталоге.</p>
          <Link to="/catalog" className="main-btn">Смотреть афишу</Link>
        </div>
        <div className="hero-ticket">
          <img src={featuredEvent.image} alt={featuredEvent.title} />
          <div>
            <span>{featuredEvent.date} · {featuredEvent.time}</span>
            <h2>{featuredEvent.title}</h2>
            <p>{featuredEvent.place}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Категории</h2>
        <div className="category-row">
          {categories.slice(1).map((category) => <span key={category}>{category}</span>)}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>Ближайшие события</h2>
          <Link to="/catalog">Все события</Link>
        </div>
        <div className="event-list">
          {popularEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
            />
          ))}
        </div>
      </section>
    </>
  );
}
