import { Navbar as BsNavbar, Nav, Container, Button } from 'react-bootstrap';
import { NavLink, Link } from 'react-router-dom';
import logoImg from '../assets/Logo.png';

function Navbar() {
  return (
    <BsNavbar expand="md" className="border-bottom py-3">
      <Container>
        <BsNavbar.Brand as={NavLink} to="/" className="fw-bold fs-4 d-flex align-items-center">
          <img
            src={logoImg}
            alt="Logo"
            height="36"
            className="d-inline-block align-top"
          />
        </BsNavbar.Brand>
        <BsNavbar.Toggle aria-controls="main-navbar" />
        <BsNavbar.Collapse id="main-navbar">
          <Nav className="mx-auto gap-4">
            <Nav.Link as={NavLink} to="/" end>
              Main
            </Nav.Link>
            <Nav.Link as={NavLink} to="/demo">
              Demo
            </Nav.Link>
            <Nav.Link as={NavLink} to="/guide">
              Guide
            </Nav.Link>
          </Nav>
          <Button as={Link} to="/login" variant="dark" className="px-4 py-2">
            Login
          </Button>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
}

export default Navbar;