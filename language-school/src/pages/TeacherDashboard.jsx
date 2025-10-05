import { teacherProfile } from '../data/mockData'

const TeacherDashboard = () => {
  return (
    <div className="page dashboard">
      <header className="dashboard-header">
        <div className="user-info">
          <img src={teacherProfile.avatar} alt={teacherProfile.name} className="avatar" />
          <div>
            <h1>{teacherProfile.name}</h1>
            <p>{teacherProfile.specialization}</p>
            <p className="muted">Ближайший созвон с методистом — {teacherProfile.nextCheckIn}</p>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn ghost" type="button">
            Поделиться материалами
          </button>
          <button className="btn primary" type="button">
            Создать урок
          </button>
        </div>
      </header>

      <section className="dashboard-grid">
        {teacherProfile.groups.map((group) => (
          <div className="panel wide group-panel" key={group.id}>
            <header className="group-header">
              <div>
                <h2>{group.name}</h2>
                <p>
                  {group.language} · {group.schedule}
                </p>
              </div>
              <span className="chip">Фокус: {group.focus}</span>
            </header>
            <table className="students-table">
              <thead>
                <tr>
                  <th>Ученик</th>
                  <th>Успеваемость</th>
                  <th>Посещаемость</th>
                  <th>Зона роста</th>
                  <th>Комментарий</th>
                </tr>
              </thead>
              <tbody>
                {group.students.map((student) => (
                  <tr key={student.name}>
                    <td>{student.name}</td>
                    <td>{student.grade}</td>
                    <td>{student.attendance}</td>
                    <td>{student.focusArea}</td>
                    <td>{student.lastFeedback}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </section>
    </div>
  )
}

export default TeacherDashboard
