import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container">
        <Link to="/" className="navbar-brand fw-bold">
          EventHub
        </Link>

        <div className="flex gap-3">
          <Link
            to="/"
            className="text-white text-decoration-none"
          >
            Home
          </Link>

          <Link
            to="/events"
            className="text-white text-decoration-none"
          >
            Events
          </Link>

          <Link
            to="/register"
            className="text-white text-decoration-none"
          >
            Register
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar