import { useEffect, useState } from 'react';

const newsImages = [
  'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1522158637959-30385a09e0da?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=700&q=80',
];

const newsTitles = [
  'Открыта продажа билетов на новые концерты',
  'В городскую афишу добавили летние фестивали',
  'Выставочные пространства обновили расписание',
  'Организаторы подготовили специальные предложения',
];

export default function News() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  function loadNews() {
    setLoading(true);
    setError('');

    fetch('https://jsonplaceholder.typicode.com/posts?_limit=4')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Ошибка загрузки');
        }
        return response.json();
      })
      .then((items) => {
        const preparedNews = items.map((item, index) => ({
          id: item.id,
          title: newsTitles[index] || item.title,
          text: item.body,
          image: newsImages[index % newsImages.length],
          date: `${18 + index} мая`,
        }));
        setNews(preparedNews);
      })
      .catch(() => setError('Не удалось загрузить новости. Попробуйте обновить страницу.'))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadNews();
  }, []);

  return (
    <section className="section">
      <div className="section-heading">
        <div>
          <span className="tag">Внешний API</span>
          <h1>Новости мероприятий</h1>
        </div>
        <button className="main-btn" onClick={loadNews}>Обновить</button>
      </div>

      {loading && <p className="counter">Загружаем новости...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="news-grid">
          {news.map((item) => (
            <article className="news-card" key={item.id}>
              <img src={item.image} alt={item.title} />
              <div>
                <span>{item.date}</span>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
