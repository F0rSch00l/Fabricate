import { Container } from 'react-bootstrap';

function Demo() {
  return (
    <Container className="py-5 d-flex align-items-center justify-content-center min-vh-50 overflow-hidden">
      <span className="wip-watermark-text" aria-hidden="true">
        W.I.P.
      </span>
    </Container>
  );
}

export default Demo;