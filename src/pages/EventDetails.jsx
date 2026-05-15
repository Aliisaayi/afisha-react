import { Link, useParams } from 'react-router-dom';
import { events } from '../data/events.js';

export default function EventDetails() {
  const { id } = useParams();
  const event = events.find((item) => item.id === Number(id));
  const relatedEvents = events.filter((item) => item.id !== event?.id).slice(0, 2);

  if (!event) return <section className="section"><h1>Мероприятие не найдено</h1></section>;

  return (
    <section className="details">
      <img src={event.image} alt={event.title} />
      <div>
        <span className="tag">{event.category}</span>
        <h1>{event.title}</h1>
        <p>{event.description}</p>
        <div className="info-box">
          <p><b>Дата:</b> {event.date}, {event.time}</p>
          <p><b>Город:</b> {event.city}</p>
          <p><b>Место:</b> {event.place}</p>
          <p><b>Цена:</b> {event.price === 0 ? 'Бесплатно' : `${event.price} ₽`}</p>
        </div>
        <div className="details-thumbs">
          {relatedEvents.map((item) => (
            <Link to={`/event/${item.id}`} key={item.id}>
              <img src={item.image} alt={item.title} />
              <span>{item.title}</span>
            </Link>
          ))}
        </div>
        <Link to="/catalog" className="back-link">← Назад в каталог</Link>
      </div>
    </section>
  );
}
