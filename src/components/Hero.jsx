import { Container, Row, Col, Button } from 'react-bootstrap'

// The big intro section with the headline and the two main buttons.
function Hero() {
  return (
    <section id="hero" className="py-5 mt-5">
      <Container>
        <Row className="align-items-center g-4">
          {/* Left side: text */}
          <Col md={6} className="fade-in">
            <p className="text-uppercase text-secondary small mb-2">
              New collection out now
            </p>
            <h1 className="display-5 fw-bold">
              Style that fits your everyday life.
            </h1>
            <p className="lead mt-3">
              Trendy and affordable clothes for men and women, from Amir&apos;s
              new seasonal collection.
            </p>
            <div className="d-flex gap-2 flex-wrap mt-4">
              {/* TODO: link the buttons to the real shop / map page */}
              <Button href="#bestsellers" variant="accent" size="lg">
                Shop the collection
              </Button>
              <Button href="#contact" variant="outline-dark" size="lg">
                Visit our store
              </Button>
            </div>
          </Col>

          {/* Right side: big fashion image */}
          <Col md={6} className="fade-in-slow">
            {/* TODO: replace the placeholder image with a real store photo */}
            <img
              src="https://picsum.photos/seed/amir-hero/800/600"
              alt="Two young people wearing the new Amir collection"
              className="img-fluid rounded-3 shadow hero-img"
            />
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Hero
