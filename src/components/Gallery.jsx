import { Container, Row, Col, Button } from 'react-bootstrap'
import { storeInfo } from '../data/storeInfo.js'

// A simple gallery of store photos, like a mini Instagram feed.
function Gallery() {
  // 6 square placeholder photos. TODO: replace with real photos.
  const photos = [1, 2, 3, 4, 5, 6]

  return (
    <section id="gallery" className="py-5">
      <Container>
        <div className="text-center mb-4">
          <h2>Follow us on Instagram</h2>
          <p className="text-secondary">Daily outfits, new arrivals and store news.</p>
        </div>

        <Row xs={4} md={6} className="g-2 mb-4">
          {photos.map((number) => (
            <Col key={number}>
              {/* TODO: replace the placeholders with real Instagram photos */}
              <img
                src={`https://picsum.photos/seed/amir-gallery-${number}/400/400`}
                alt={`Photo from the Amir Instagram feed number ${number}`}
                className="square-img rounded"
              />
            </Col>
          ))}
        </Row>

        <div className="text-center">
          <Button
            href={storeInfo.instagram}
            target="_blank"
            rel="noreferrer"
            variant="dark"
          >
            <i className="bi bi-instagram me-2" aria-hidden="true"></i>
            Follow us on Instagram
          </Button>
        </div>
      </Container>
    </section>
  )
}

export default Gallery
