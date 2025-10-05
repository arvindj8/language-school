import { Link } from 'react-router-dom'
import {
  contacts,
  learningSteps,
  programs,
  schoolHighlights,
  schoolInfo,
  testimonials
} from '../data/mockData'

const Home = () => {
  return (
    <div className="page home-page">
      <section className="hero">
        <div className="hero-text">
          <span className="badge">{schoolInfo.name}</span>
          <h1>{schoolInfo.tagline}</h1>
          <p>{schoolInfo.description}</p>
          <div className="hero-actions">
            <a className="btn primary" href={contacts.phoneLink}>
              Записаться на бесплатное занятие
            </a>
            <Link className="btn ghost" to="/cabinet/student">
              Личный кабинет ученика
            </Link>
          </div>
        </div>
        <div className="hero-card">
          {schoolInfo.heroStats.map((item) => (
            <div className="hero-card__stat" key={item.label}>
              <span className="stat-value">{item.value}</span>
              <span className="stat-label">{item.label}</span>
            </div>
          ))}
          <div className="hero-contact">
            <span className="hero-contact__label">Связаться</span>
            <a href={contacts.phoneLink}>{contacts.phone}</a>
            <span>{contacts.address}</span>
            <span>{contacts.schedule}</span>
          </div>
        </div>
      </section>

      <section className="about">
        <div className="about-card">
          <h2>О школе</h2>
          <p>{schoolInfo.about}</p>
          <p className="muted">{schoolInfo.promise}</p>
        </div>
      </section>

      <section className="highlights">
        {schoolHighlights.map((item) => (
          <div className="highlight" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </section>

      <section className="catalog">
        <div className="section-heading">
          <h2>Программы и тарифы</h2>
          <p>Выберите подходящий формат: группы для дошкольников и школьников или индивидуальные занятия.</p>
        </div>
        <div className="catalog-grid">
          {programs.map((program) => (
            <article className="course-card" key={program.id}>
              <header>
                <span className="course-category">{program.audience}</span>
                <h3>{program.title}</h3>
              </header>
              <p>{program.description}</p>
              <ul className="course-features">
                {program.features.map((feature) => (
                  <li key={`${program.id}-${feature}`}>{feature}</li>
                ))}
              </ul>
              <footer>
                <div>
                  <span className="course-price">{program.price}</span>
                  <span className="course-duration">{program.rate}</span>
                </div>
                <a className="btn secondary" href={contacts.whatsapp} target="_blank" rel="noreferrer">
                  Уточнить расписание
                </a>
              </footer>
            </article>
          ))}
        </div>
      </section>

      <section className="steps">
        <div className="section-heading">
          <h2>Как начать учёбу</h2>
          <p>Мы сопровождаем на каждом этапе — от тестирования до регулярной обратной связи.</p>
        </div>
        <div className="steps-grid">
          {learningSteps.map((step) => (
            <div className="step-card" key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="testimonials">
        <div className="section-heading">
          <h2>Отзывы родителей и учеников</h2>
          <p>Делимся впечатлениями тех, кто уже учится с нами.</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((item) => (
            <figure className="testimonial-card" key={item.author}>
              <blockquote>“{item.quote}”</blockquote>
              <figcaption>
                <span className="testimonial-author">{item.author}</span>
                <span className="testimonial-role">{item.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="contact-card">
        <h2>Связаться со школой</h2>
        <div className="contact-details">
          <div>
            <span className="contact-label">Телефон</span>
            <a href={contacts.phoneLink}>{contacts.phone}</a>
          </div>
          <div>
            <span className="contact-label">Email</span>
            <a href={`mailto:${contacts.email}`}>{contacts.email}</a>
          </div>
          <div>
            <span className="contact-label">Адрес</span>
            <span>{contacts.address}</span>
          </div>
          <div>
            <span className="contact-label">График</span>
            <span>{contacts.schedule}</span>
          </div>
        </div>
        <a className="btn primary" href={contacts.whatsapp} target="_blank" rel="noreferrer">
          Написать в WhatsApp
        </a>
      </section>
    </div>
  )
}

export default Home
