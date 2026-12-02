import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Register() {
  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={6} lg={5}>
          <Card className="border p-4 plain-card">
            <Card.Body>
              <h2 className="mb-2 text-center">Create an account</h2>
              <p className="text-center mb-4">
                Fill in your details to get started.
              </p>

              <Form>
                <Form.Group className="mb-3" controlId="registerName">
                  <Form.Label>Full name</Form.Label>
                  <Form.Control type="text" placeholder="John Doe" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="registerEmail">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control type="email" placeholder="name@example.com" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="registerPassword">
                  <Form.Label>Password</Form.Label>
                  <Form.Control type="password" placeholder="Create a password" />
                </Form.Group>

                <Form.Group className="mb-4" controlId="registerConfirmPassword">
                  <Form.Label>Confirm password</Form.Label>
                  <Form.Control type="password" placeholder="Repeat your password" />
                </Form.Group>

                <Button type="button" className="w-100 py-2 mb-3">
                  Register
                </Button>
              </Form>

              <p className="text-center small mb-0">
                Already have an account?{' '}
                <Link to="/login">
                  Login
                </Link>
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Register;