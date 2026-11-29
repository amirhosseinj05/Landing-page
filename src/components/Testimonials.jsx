import { Carousel, Container, Card, Col, Row } from 'react-bootstrap'
import testimonials from '../data/testimonials.js'

// Customer reviews shown in a simple carousel (one review per slide).
function Testimonials() {
  return (
    <section id="testimonials" className="py-5">
      <Container>
        <div className="text-center mb-4">
          <h2>What our customers say</h2>
          <p className="text-secondary">Real feedback from real shoppers.</p>
        </div>

        <Row className="justify-content-center">
          <Col lg={7}>
            <Carousel>
              {testimonials.map((testimonial) => (
                <Carousel.Item key={testimonial.id}>
                  <Card className="text-center border-0 p-4">
                    <Card.Img
                      src={testimonial.avatar}
                      alt={`Avatar of ${testimonial.name}`}
                      className="rounded-circle mx-auto"
                      style={{ width: '72px', height: '72px', objectFit: 'cover' }}
                    />
                    <Card.Body>
                      <Card.Text className="testimonial-text fs-5">
                        “{testimonial.text}”
                      </Card.Text>
                      <Card.Subtitle className="text-secondary">
                        {testimonial.name}
                      </Card.Subtitle>
                    </Card.Body>
                  </Card>
                </Carousel.Item>
              ))}
            </Carousel>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Testimonials
