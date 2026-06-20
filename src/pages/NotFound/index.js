import {Link} from 'react-router-dom'
import './index.css'

const NotFound = () => (
  <div className="not-found-container">
    <h1>404 - Page Not Found</h1>

    <p>The page you are looking for does not exist.</p>

    <Link to="/">
      Back to dashboard
    </Link>
  </div>
)

export default NotFound