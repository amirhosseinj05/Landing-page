import { Accordion, Container } from 'react-bootstrap'
import faqs from '../data/faq.js'

// Frequently asked questions, rendered from the data file.
function Faq() {
  return (
    <section id="faq" className="py-5">
      <Container>
        <div className="text-center mb-4">
          <h2>FAQ</h2>
          <p className="text-secondary">Answers to the questions we get the most.</p>
        </div>

        <Accordion defaultActiveKey="0" className="mx-auto" style={{ maxWidth: '720px' }}>
          {faqs.map((faq, index) => (
            <Accordion.Item key={faq.id} eventKey={String(index)}>
              <Accordion.Header>{faq.question}</Accordion.Header>
              <Accordion.Body>{faq.answer}</Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>
      </Container>
    </section>
  )
}

export default Faq
