import { Link, useLocation } from 'react-router-dom'

function Confirmation() {
  const location = useLocation()

  const name = location.state?.name
  const event = location.state?.event

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-7">

          <div className="alert alert-success shadow text-center p-5 rounded-4">

            <h1 className="fw-bold">
              Registration Successful!
            </h1>

            {name && event ? (
              <p className="lead mt-3">
                Thanks, <strong>{name}</strong>!
                <br />
                You are registered for{' '}
                <strong>{event}</strong>.
              </p>
            ) : (
              <p>
                Your registration has been successfully
                submitted.
              </p>
            )}

            <Link
              to="/events"
              className="btn btn-success mt-3"
            >
              Browse Events
            </Link>

          </div>

        </div>
      </div>
    </div>
  )
}

export default Confirmation