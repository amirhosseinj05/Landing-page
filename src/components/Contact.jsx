import { useState } from 'react'
import { Container, Row, Col, Form, Button, Alert, ListGroup } from 'react-bootstrap'
import { storeInfo } from '../data/storeInfo.js'

// The contact section: a simple form + the store contact info.
function Contact() {
  // state for the form inputs, the errors and the success message
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  // basic client-side validation, run when the form is submitted
  function handleSubmit(event) {
    event.preventDefault()

    const newErrors = {}

    if (name.trim() === '') {
      newErrors.name = 'Please enter your name.'
    }
    if (!email.match(/^\S+@\S+\.\S+$/)) {
      newErrors.email = 'Please enter a valid email address.'
    }
    if (message.trim().length < 10) {
      newErrors.message = 'Your message should be at least 10 characters.'
    }

    setErrors(newErrors)

    // if there are no errors we show the success alert
    if (Object.keys(newErrors).length === 0) {
      setSent(true)
      setName('')
      setEmail('')
      setMessage('')

      // TODO: connect a real email service here, for example Formspree:
      // 1. create a form at https://formspree.io
      // 2. post the data with fetch() to your Formspree URL
      // (or use EmailJS: https://www.emailjs.com)
    }
  }

  return (
    <section id="contact" className="py-5">
      <Container>
        <div className="text-center mb-4">
          <h2>Contact us</h2>
          <p className="text-secondary">
            Send us a message, or just come and say hi at the store.
          </p>
        </div>

        <Row className="g-4">
          {/* Left column: the form */}
          <Col md={7}>
            {sent && (
              <Alert variant="success" dismissible onClose={() => setSent(false)}>
                <i className="bi bi-check-circle me-2" aria-hidden="true"></i>
                Thank you! Your message was sent. We will reply soon.
              </Alert>
            )}

            <Form noValidate onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="contact-name">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  isInvalid={!!errors.name}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.name}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3" controlId="contact-email">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  isInvalid={!!errors.email}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.email}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3" controlId="contact-message">
                <Form.Label>Message</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  placeholder="How can we help you?"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  isInvalid={!!errors.message}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.message}
                </Form.Control.Feedback>
              </Form.Group>

              <Button type="submit" variant="accent" size="lg">
                Send message
              </Button>
            </Form>
          </Col>

          {/* Right column: contact info */}
          <Col md={5}>
            <ListGroup variant="flush">
              <ListGroup.Item>
                <i className="bi bi-telephone me-2 text-accent" aria-hidden="true"></i>
                {storeInfo.phone}
              </ListGroup.Item>
              <ListGroup.Item>
                <i className="bi bi-envelope me-2 text-accent" aria-hidden="true"></i>
                {storeInfo.email}
              </ListGroup.Item>
              <ListGroup.Item>
                <i className="bi bi-geo-alt me-2 text-accent" aria-hidden="true"></i>
                {storeInfo.address}
              </ListGroup.Item>
              <ListGroup.Item>
                <i className="bi bi-clock me-2 text-accent" aria-hidden="true"></i>
                {storeInfo.workingHours}
              </ListGroup.Item>
            </ListGroup>

            <div className="d-flex gap-3 fs-3 mt-3">
              <a
                href={storeInfo.instagram}
                target="_blank"
                rel="noreferrer"
                className="text-dark"
                aria-label="Amir on Instagram"
              >
                <i className="bi bi-instagram" aria-hidden="true"></i>
              </a>
              <a
                href={storeInfo.telegram}
                target="_blank"
                rel="noreferrer"
                className="text-dark"
                aria-label="Amir on Telegram"
              >
                <i className="bi bi-telegram" aria-hidden="true"></i>
              </a>
              <a
                href={storeInfo.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="text-dark"
                aria-label="Amir on WhatsApp"
              >
                <i className="bi bi-whatsapp" aria-hidden="true"></i>
              </a>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Contact
