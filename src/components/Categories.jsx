import { Container, Row, Col, Card, Button } from 'react-bootstrap'
import categories from '../data/categories.js'

// The 4 main shop categories (Men, Women, Accessories, New Arrivals).
function Categories() {
  return (
    <section id="categories" className="py-5">
      <Container>
        <div className="text-center mb-4">
          <h2>Shop by category</h2>
          <p className="text-secondary">Find the style that fits you.</p>
        </div>

        <Row xs={1} sm={2} lg={4} className="g-4">
          {categories.map((category) => (
            <Col key={category.id}>
              <Card className="h-100 hover-card">
                <Card.Img variant="top" src={category.image} alt={category.alt} />
                <Card.Body className="text-center">
                  <Card.Title as="h5">{category.title}</Card.Title>
                  {/* TODO: link to the real category page or Instagram highlight */}
                  <Button href="#bestsellers" variant="outline-dark" size="sm">
                    View
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export default Categories
