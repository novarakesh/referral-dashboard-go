import Cookies from 'js-cookie'
import {Link, useNavigate} from 'react-router-dom'
import './index.css'

const Navbar = () => {
  const navigate = useNavigate()

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login')
  }

  return (
    <nav className="navbar">

      <Link to="/" className="logo-link">
        <h1>Go Business</h1>
      </Link>
      <div className='nav-block'>
        <ul>
          <li>
            <Link to="/">
              Try for free
            </Link>
          </li>
        </ul>

        <button
          type="button"
          onClick={onClickLogout}
        >
          Log out
        </button>
      </div>
    </nav>
  )
}

export default Navbar