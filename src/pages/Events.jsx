import { Link } from 'react-router-dom'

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

function Events() {
  return (
    <div className="container mt-5">
      <h1 className="text-center fw-bold mb-5">
        Upcoming Events
      </h1>

      <div className="row g-4">
        {events.map((event) => (
          <div className="col-md-4" key={event.id}>
            <div className="card h-100 shadow-sm rounded-4">
              <div className="card-body">
                <h2 className="card-title fs-4 fw-bold">
                  {event.title}
                </h2>

                <p className="card-text">
                  <strong>Date:</strong> {event.date}
                </p>

                <p className="card-text">
                  <strong>Location:</strong> {event.location}
                </p>

                <p className="card-text text-secondary">
                  {event.description}
                </p>

                <Link
                  to={`/events/${event.id}`}
                  className="btn btn-primary"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Events