import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';

export default function EventCard({ event }) {
  const day = event.date.split(' ')[0];
  const month = event.date.split(' ').slice(1).join(' ');

  return (
    <article className="card">
      <div className="date-badge">
        <b>{day}</b>
        <span>{month}</span>
      </div>
      <img src={event.image} alt={event.title} />
      <div className="card-content">
        <span className="tag">{event.category}</span>
        <h3>{event.title}</h3>
        <p className="meta">{event.date} · {event.time}</p>
        <p className="meta"><MapPin size={15} /> {event.city}, {event.place}</p>
      </div>
      <div className="card-action">
        <b>{event.price === 0 ? 'Бесплатно' : `${event.price} ₽`}</b>
        <Link to={`/event/${event.id}`} className="main-btn">Подробнее</Link>
      </div>
    </article>
  );
}
