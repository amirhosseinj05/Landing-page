import { Container, Row, Col } from 'react-bootstrap'
import { storeInfo, quickLinks } from '../data/storeInfo.js'

// Footer with quick links, social icons and the copyright line.
function Footer() {
  return (
    <footer className="py-5 bg-dark text-white-50">
      <Container>
        <Row className="gy-4">
          <Col md={4}>
            <h5 className="text-white text-uppercase">{storeInfo.name}</h5>
            <p>{storeInfo.tagline}</p>
          </Col>

          <Col md={4}>
            <h5 className="text-white">Quick links</h5>
            <ul className="list-unstyled">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-white-50 text-decoration-none">
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </Col>

          <Col md={4}>
            <h5 className="text-white">Social</h5>
            <div className="d-flex gap-3 fs-4">
              <a
                href={storeInfo.instagram}
                target="_blank"
                rel="noreferrer"
                className="text-white-50"
                aria-label="Amir on Instagram"
              >
                <i className="bi bi-instagram" aria-hidden="true"></i>
              </a>
              <a
                href={storeInfo.telegram}
                target="_blank"
                rel="noreferrer"
                className="text-white-50"
                aria-label="Amir on Telegram"
              >
                <i className="bi bi-telegram" aria-hidden="true"></i>
              </a>
              <a
                href={storeInfo.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="text-white-50"
                aria-label="Amir on WhatsApp"
              >
                <i className="bi bi-whatsapp" aria-hidden="true"></i>
              </a>
            </div>
          </Col>
        </Row>

        <hr className="text-white-50" />
        <p className="text-center mb-0">
          © {new Date().getFullYear()} {storeInfo.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  )
}

export default Footer
