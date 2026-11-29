import { Navbar, Container, Nav, Button } from 'react-bootstrap'
import { storeInfo, quickLinks } from '../data/storeInfo.js'

// Top navigation bar. Collapses into a hamburger menu on small screens.
function SiteNavbar() {
  return (
    <Navbar expand="md" fixed="top" bg="light" className="shadow-sm">
      <Container>
        {/* Store name / logo */}
        <Navbar.Brand href="#hero" className="fw-bold text-uppercase">
          {storeInfo.name}
        </Navbar.Brand>

        <Navbar.Toggle aria-label="Open the menu" />
        <Navbar.Collapse>
          {/* Links that scroll to each section */}
          <Nav className="ms-auto align-items-md-center">
            {quickLinks.slice(0, 4).map((link) => (
              <Nav.Link key={link.href} href={link.href}>
                {link.text}
              </Nav.Link>
            ))}
            <Button href="#contact" variant="accent" className="ms-md-3 mt-2 mt-md-0">
              Contact us
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default SiteNavbar
