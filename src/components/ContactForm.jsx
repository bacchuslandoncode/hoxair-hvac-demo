import { useState } from 'react'
import { serviceGroups } from '../data/services.js'
import { business } from '../data/business.js'
import { Button } from './Button.jsx'

const propertyOptions = ['Residential', 'Commercial', 'Manufactured Home']
const serviceOptions = serviceGroups.filter((group) => group.id !== 'property-types').flatMap((group) => group.services)

const initialForm = {
  name: '',
  phone: '',
  email: '',
  propertyType: propertyOptions[0],
  serviceNeeded: serviceOptions[0]?.label ?? '',
  message: '',
}

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Name is required.'
  if (!form.phone.trim()) errors.phone = 'Phone number is required.'
  else if (!/^[\d\s().+-]{7,}$/.test(form.phone.trim())) errors.phone = 'Enter a valid phone number.'
  if (!form.email.trim()) errors.email = 'Email is required.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Enter a valid email address.'
  if (!form.message.trim()) errors.message = 'Add a short message describing what you need.'
  return errors
}

export function ContactForm() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function handleChange(field) {
    return (event) => {
      setForm((prev) => ({ ...prev, [field]: event.target.value }))
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    const validationErrors = validate(form)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    const subject = `Service request: ${form.serviceNeeded} (${form.propertyType})`
    const body = [
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      `Property type: ${form.propertyType}`,
      `Service needed: ${form.serviceNeeded}`,
      '',
      form.message,
    ].join('\n')

    const mailtoUrl = `mailto:${business.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailtoUrl
    setSubmitted(true)
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form__row">
        <label className="contact-form__field">
          <span>Name</span>
          <input type="text" value={form.name} onChange={handleChange('name')} aria-invalid={Boolean(errors.name)} />
          {errors.name && <span className="contact-form__error">{errors.name}</span>}
        </label>

        <label className="contact-form__field">
          <span>Phone</span>
          <input
            type="tel"
            value={form.phone}
            onChange={handleChange('phone')}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && <span className="contact-form__error">{errors.phone}</span>}
        </label>
      </div>

      <label className="contact-form__field">
        <span>Email</span>
        <input
          type="email"
          value={form.email}
          onChange={handleChange('email')}
          aria-invalid={Boolean(errors.email)}
        />
        {errors.email && <span className="contact-form__error">{errors.email}</span>}
      </label>

      <div className="contact-form__row">
        <label className="contact-form__field">
          <span>Property type</span>
          <select value={form.propertyType} onChange={handleChange('propertyType')}>
            {propertyOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="contact-form__field">
          <span>Service needed</span>
          <select value={form.serviceNeeded} onChange={handleChange('serviceNeeded')}>
            {serviceOptions.map((service) => (
              <option key={service.id} value={service.label}>
                {service.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="contact-form__field">
        <span>Message</span>
        <textarea rows={4} value={form.message} onChange={handleChange('message')} aria-invalid={Boolean(errors.message)} />
        {errors.message && <span className="contact-form__error">{errors.message}</span>}
      </label>

      <Button as="button" variant="primary" block type="submit">
        Send Service Request
      </Button>

      {submitted && (
        <p className="contact-form__note">
          Your email app should open with this request prefilled. If it does not open, email{' '}
          <a href={business.emailHref}>{business.email}</a> directly.
        </p>
      )}
    </form>
  )
}
