import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import StudentDashboard from './pages/StudentDashboard'
import TeacherDashboard from './pages/TeacherDashboard'
import './App.css'

const App = () => {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="topbar">
          <NavLink to="/" className="logo">
            Shashkova School
          </NavLink>
          <nav className="nav">
            <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              Главная
            </NavLink>
            <NavLink
              to="/cabinet/student"
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              Кабинет ученика
            </NavLink>
            <NavLink
              to="/cabinet/teacher"
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              Кабинет преподавателя
            </NavLink>
          </nav>
        </header>

        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cabinet/student" element={<StudentDashboard />} />
            <Route path="/cabinet/teacher" element={<TeacherDashboard />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>
            © {new Date().getFullYear()} Языковая школа Карины Шашковой. Английский для детей и взрослых в Краснодаре.
          </p>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
