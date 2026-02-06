import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Logo from "../assets/logo.png";
import { FaSearch, FaBell } from "react-icons/fa";
import { MdAccountCircle } from "react-icons/md";

function Navbarm() {
  return (
    <Navbar className="navbar" variant="dark" expand="lg">
      <Container fluid>
        <Navbar.Brand href="#home">
          <img src={Logo} width="100" alt="logo" />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#link">TV Shows</Nav.Link>
            <Nav.Link href="#link">Movies</Nav.Link>
            <Nav.Link href="#link">Recently Added</Nav.Link>
            <Nav.Link href="#link">My List</Nav.Link>
          </Nav>

          <div className="d-flex align-items-center">
            <FaSearch className="text-white ms-3" size={20} />
            <FaBell className="text-white ms-3" size={20} />
            <MdAccountCircle className="text-white ms-3" size={25} />
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navbarm;
