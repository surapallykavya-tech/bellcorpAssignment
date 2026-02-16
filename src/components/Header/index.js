import { NavLink, useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const Header = () => {
  const navigate = useNavigate()

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login')
  }

  return (
    <nav className="nav-header">
      <div className="nav-content">
        <h1 className="nav-logo">Bellcorp Expenses Tracker</h1>
      </div>

      <ul className="nav-menu">
        <li>
          <NavLink
            to="/"
            className="nav-link"
           
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/dashboard"
            className="nav-link"
          >
            Dashboard
          </NavLink>
        </li>

        <li>
          <button
            type="button"
            className="logout-mobile-btn"
            onClick={onClickLogout}
          >
            <img
              src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-log-out-img.png"
              alt="logout icon"
              className="logout-icon"
            />
          </button>
        </li>
      </ul>
    </nav>
  )
}

export default Header
