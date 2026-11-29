import { Container, Row, Col } from 'react-bootstrap'
import reasons from '../data/reasons.js'

// Short reasons why customers should choose the store.
function WhyUs() {
  return (
    <section id="whyus" className="py-5">
      <Container>
        <div className="text-center mb-4">
          <h2>Why choose us</h2>
          <p className="text-secondary">A few simple promises we keep.</p>
        </div>

        <Row xs={1} sm={2} lg={4} className="g-4">
          {reasons.map((reason) => (
            <Col key={reason.id} className="text-center">
              <i
                className={`bi ${reason.icon} text-accent display-5`}
                aria-hidden="true"
              ></i>
              <h5 className="mt-3">{reason.title}</h5>
              <p className="text-secondary">{reason.text}</p>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export default WhyUs
