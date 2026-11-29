import { Container, Row, Col, Button } from 'react-bootstrap'

// The colored discount banner in the middle of the page.
function OfferBanner() {
  return (
    <section id="offer" className="offer-banner py-5">
      <Container>
        <Row className="align-items-center g-3">
          <Col md={8}>
            <h2 className="mb-1">Season sale: 20% off everything</h2>
            <p className="mb-0">
              Only until the end of the month. Come to the store or order online.
            </p>
          </Col>
          <Col md={4} className="text-md-end">
            <Button href="#contact" variant="light" size="lg">
              Get the offer
            </Button>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default OfferBanner
