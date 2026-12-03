import { useState } from 'react'
import contactService from '../../../services/contactService'

const initialFormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '' // Honeypot: মানুষ দেখতে পায় না, বট ভরে ফেলে
}

const submitContactForm = (data) => contactService().sendMessage(data)

const ContactForm = () => {
  const [formData, setFormData] = useState(initialFormData)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState(null)

  const validate = () => {
    const newErrors = {}
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required.'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.'
    } else if (!emailPattern.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.'
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required.'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required.'
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters.'
    }

    return newErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value
    })

    setErrors({
      ...errors,
      [name]: ''
    })

    setFeedback(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // একবার পাঠানো চলতে থাকলে আবার পাঠানো যাবে না
    if (isSubmitting) return

    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    setIsSubmitting(true)
    setFeedback(null)

    try {
      await submitContactForm({
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
        website: formData.website
      })

      setFormData(initialFormData)
      setFeedback({ type: 'success', message: 'Thank you! Your message has been sent.' })
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error.message || 'Something went wrong. Please try again.'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass = (field) =>
    `theme-input w-full rounded-xl px-4 py-3.5 placeholder:text-(--portfolio-muted) outline-none transition duration-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 ${
      errors[field] ? 'border-red-500' : ''
    }`

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {/* Name & Email */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm muted-text mb-2">
            Your Name
          </label>

          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            className={inputClass('name')}
          />

          {errors.name && <p className="text-red-400 text-sm mt-2">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm muted-text mb-2">
            Your Email
          </label>

          <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Type Your Email"
            className={inputClass('email')}
          />

          {errors.email && <p className="text-red-400 text-sm mt-2">{errors.email}</p>}
        </div>
      </div>

      {/* Subject */}
      <div>
        <label htmlFor="subject" className="block text-sm muted-text mb-2">
          Subject
        </label>

        <input
          id="subject"
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          placeholder="What is this about?"
          className={inputClass('subject')}
        />

        {errors.subject && <p className="text-red-400 text-sm mt-2">{errors.subject}</p>}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm muted-text mb-2">
          Your Message
        </label>

        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell me about your project..."
          rows="6"
          className={`${inputClass('message')} resize-none`}
        />

        {errors.message && <p className="text-red-400 text-sm mt-2">{errors.message}</p>}
      </div>

      {/* Honeypot: লুকানো ঘর, মানুষ দেখে না */}
      <div aria-hidden="true" className="absolute left-[-9999px] w-px h-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          name="website"
          value={formData.website}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {/* Feedback */}
      {feedback && (
        <p
          role="status"
          className={`text-sm ${feedback.type === 'error' ? 'text-red-400' : 'text-green-400'}`}
        >
          {feedback.message}
        </p>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-3 bg-linear-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl shadow-lg shadow-purple-900/20 transition duration-300 hover:-translate-y-1"
      >
        {isSubmitting ? 'Sending...' : 'Send Message'}
        {!isSubmitting && <span>↗</span>}
      </button>

      <p className="text-center text-xs muted-text">
        Your information will only be used to respond to your message.
      </p>
    </form>
  )
}

export default ContactForm