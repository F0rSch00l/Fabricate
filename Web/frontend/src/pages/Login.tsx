import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Login() {
  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={6} lg={5}>
          <Card className="border p-4 plain-card">
            <Card.Body>
              <h2 className="mb-2 text-center">Login</h2>
              <p className="text-center mb-4">
                Welcome back. Sign in to continue.
              </p>

              <Form>
                <Form.Group className="mb-3" controlId="loginEmail">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control type="email" placeholder="name@example.com" />
                </Form.Group>

                <Form.Group className="mb-4" controlId="loginPassword">
                  <Form.Label>Password</Form.Label>
                  <Form.Control type="password" placeholder="Enter your password" />
                </Form.Group>

                <Button type="button" className="w-100 py-2 mb-3">
                  Login
                </Button>
              </Form>

              <p className="text-center small mb-0">
                Don't have an account?{' '}
                <Link to="/register">
                  Register
                </Link>
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Login;