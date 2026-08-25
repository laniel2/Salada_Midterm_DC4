import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="container mt-5">
      <div className="text-center bg-light rounded-4 shadow p-5">
        <h1 className="display-4 fw-bold">
          Welcome to Salada's EventHub!
        </h1>

        <p className="lead mt-3">
          Discover upcoming student events and register
          to participate.
        </p>

        <p className="text-secondary">
          Hi i am Alaniel Salada a BSIT-3 Section-1  Student, This is my Midterm Simple Project React with Bootstrap and TailwindCss
        </p>

        <Link
          to="/events"
          className="btn btn-primary btn-lg mt-3"
        >
          Browse Events
        </Link>
      </div>
    </div>
  )
}

export default Home