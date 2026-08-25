import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Register() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    event: ''
  })

  const [errors, setErrors] = useState({})

  function handleChange(e) {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value
    })
  }

  function handleSubmit(e) {
    e.preventDefault()

    const newErrors = {}

    if (formData.name.trim() === '') {
      newErrors.name = 'Name is required.'
    }

    if (formData.email.trim() === '') {
      newErrors.email = 'Email is required.'
    } else if (!formData.email.includes('@')) {
      newErrors.email =
        'Please enter a valid email address.'
    }

    if (formData.event === '') {
      newErrors.event =
        'Please select an event.'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      return
    }

    navigate('/confirmation', {
      state: {
        name: formData.name,
        event: formData.event
      }
    })
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-6">

          <div className="card shadow-lg rounded-4">
            <div className="card-body p-5">

              <h1 className="text-center fw-bold mb-4">
                Event Registration
              </h1>

              <form onSubmit={handleSubmit}>

                {/* Name */}
                <div className="mb-3">
                  <label
                    htmlFor="name"
                    className="form-label fw-semibold"
                  >
                    Full Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    className={`form-control ${
                      errors.name
                        ? 'is-invalid'
                        : ''
                    }`}
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                  />

                  {errors.name && (
                    <div className="invalid-feedback">
                      {errors.name}
                    </div>
                  )}
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label
                    htmlFor="email"
                    className="form-label fw-semibold"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={`form-control ${
                      errors.email
                        ? 'is-invalid'
                        : ''
                    }`}
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                  />

                  {errors.email && (
                    <div className="invalid-feedback">
                      {errors.email}
                    </div>
                  )}
                </div>

                {/* Event */}
                <div className="mb-4">
                  <label
                    htmlFor="event"
                    className="form-label fw-semibold"
                  >
                    Select Event
                  </label>

                  <select
                    id="event"
                    name="event"
                    className={`form-select ${
                      errors.event
                        ? 'is-invalid'
                        : ''
                    }`}
                    value={formData.event}
                    onChange={handleChange}
                  >
                    <option value="">
                      -- Select an Event --
                    </option>

                    <option value="Programming Contest">
                      Programming Contest
                    </option>

                    <option value="Graphics Design Competition">
                      Graphic Designing
                    </option>

                    <option value="Tech Career Talk Benjie Lenteria">
                      Tech Career Talk
                    </option>
                  </select>

                  {errors.event && (
                    <div className="invalid-feedback">
                      {errors.event}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100 py-2"
                >
                  Register for Event
                </button>

              </form>

            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Register