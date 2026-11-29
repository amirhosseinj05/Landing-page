import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap'
import products from '../data/products.js'
import { storeInfo } from '../data/storeInfo.js'

// The 6 best sellers. The data comes from src/data/products.js
function Products() {
  return (
    <section id="bestsellers" className="py-5">
      <Container>
        <div className="text-center mb-4">
          <h2>Best sellers</h2>
          <p className="text-secondary">The pieces everyone is buying this season.</p>
        </div>

        <Row xs={1} sm={2} lg={3} className="g-4">
          {products.map((product) => (
            <Col key={product.id}>
              <Card className="h-100 hover-card position-relative">
                {/* small badge like "New" or "Sale" */}
                {product.badge && (
                  <Badge
                    bg={product.badge === 'Sale' ? 'danger' : 'dark'}
                    className="product-badge"
                  >
                    {product.badge}
                  </Badge>
                )}
                <Card.Img variant="top" src={product.image} alt={product.alt} />
                <Card.Body className="text-center">
                  <Card.Title as="h5">{product.name}</Card.Title>
                  <p className="fs-5 fw-semibold mb-3">{product.price}</p>
                  {/* For now the Order button opens WhatsApp.
                      TODO: replace orderLink in storeInfo.js with the real link */}
                  <Button
                    href={storeInfo.orderLink}
                    target="_blank"
                    rel="noreferrer"
                    variant="accent"
                    size="sm"
                  >
                    <i className="bi bi-whatsapp me-1" aria-hidden="true"></i>
                    Order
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

export default Products
