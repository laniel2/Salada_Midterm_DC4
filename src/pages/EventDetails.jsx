import { Link, useParams } from 'react-router-dom'

const events = [
  {
    id: 1,
    title: 'Programming Contest',
    date: 'September 5, 2026',
    location: 'CLAB1',
    description:
      'BSIT student programming contest at MDC.'
  },
  {
 id: 2,
    title: 'Graphics Design Competition',
    date: 'September 12, 2026',
    location: 'CLAB2',
    description:
      'BSIT Graphic designing contest happening at MDC, register now.'
  },
  {
    id: 3,
    title: 'Tech Career Talk Benjie Lenteria',
    date: 'September 20, 2026',
    location: 'MMC',
    description:
      'Learn Master class talks about benjie lenteria.'
  }
]

function EventDetails() {
  const { id } = useParams()

  const event = events.find(
    (event) => event.id === Number(id)
  )

  if (!event) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">
          <h1>Event Not Found</h1>

          <Link to="/events">
            Back to Events
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mt-5">
      <div className="card shadow-lg rounded-4">
        <div className="card-body p-5">
          <h1 className="fw-bold mb-4">
            {event.title}
          </h1>

          <p>
            <strong>Date:</strong> {event.date}
          </p>

          <p>
            <strong>Location:</strong> {event.location}
          </p>

          <p className="text-secondary">
            {event.description}
          </p>

          <div className="flex gap-3 mt-4">
            <Link
              to="/register"
              className="btn btn-success"
            >
              Register Now
            </Link>

            <Link
              to="/events"
              className="btn btn-outline-secondary"
            >
              Back to Events
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EventDetails