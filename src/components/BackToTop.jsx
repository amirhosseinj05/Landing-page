import { useState, useEffect } from 'react'
import { Button } from 'react-bootstrap'

// A small floating button that scrolls the page back to the top.
function BackToTop() {
  const [visible, setVisible] = useState(false)

  // show the button only after the user scrolls down a bit
  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 400)
    }

    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!visible) {
    return null
  }

  return (
    <Button
      variant="accent"
      className="back-to-top rounded-circle p-3"
      onClick={scrollToTop}
      aria-label="Back to top"
    >
      <i className="bi bi-arrow-up" aria-hidden="true"></i>
    </Button>
  )
}

export default BackToTop
