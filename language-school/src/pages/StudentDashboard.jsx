import { studentProfile } from '../data/mockData'

const StudentDashboard = () => {
  return (
    <div className="page dashboard">
      <header className="dashboard-header">
        <div className="user-info">
          <img src={studentProfile.avatar} alt={studentProfile.name} className="avatar" />
          <div>
            <h1>Привет, {studentProfile.name}!</h1>
            <p>
              Уровень {studentProfile.level} · Группа {studentProfile.group} · Наставник —{' '}
              {studentProfile.mentor}
            </p>
            <div className="chips">
              {studentProfile.focusAreas.map((area) => (
                <span key={area} className="chip">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
        <button className="btn ghost" type="button">
          Запросить обратную связь
        </button>
      </header>

      <section className="dashboard-grid">
        <div className="panel wide">
          <h2>Ближайшие занятия</h2>
          <ul className="timeline">
            {studentProfile.upcomingLessons.map((lesson) => (
              <li key={lesson.topic}>
                <div>
                  <strong>{lesson.topic}</strong>
                  <span>{lesson.format}</span>
                </div>
                <span>{lesson.date}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel">
          <h2>Достижения</h2>
          <ul className="metrics">
            {studentProfile.achievements.map((achievement) => (
              <li key={achievement.label}>
                <span className="metric-value">{achievement.value}</span>
                <span className="metric-label">{achievement.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel wide table-panel">
          <h2>Прогресс по модулям</h2>
          <table>
            <thead>
              <tr>
                <th>Модуль</th>
                <th>Оценка</th>
                <th>Прогресс</th>
              </tr>
            </thead>
            <tbody>
              {studentProfile.grades.map((item) => (
                <tr key={item.module}>
                  <td>{item.module}</td>
                  <td>{item.grade}</td>
                  <td>
                    <div className="progress-wrapper">
                      <div className="progress">
                        <div className="progress-bar" style={{ width: `${item.progress}%` }} />
                      </div>
                      <span className="progress-label">{item.progress}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default StudentDashboard
