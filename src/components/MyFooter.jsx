import { Container, Row, Col, Button } from "react-bootstrap";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

function MyFooter() {
  return (
    <footer className="mt-5 text-white">
      <Container>
        <Row className="justify-content-start mb-3">
          <Col xs="auto" className="d-flex gap-3">
            <FaFacebookF className="footer-icon" size={20} />
            <FaInstagram className="footer-icon" size={20} />
            <FaTwitter className="footer-icon" size={20} />
            <FaYoutube className="footer-icon" size={20} />
          </Col>
        </Row>

        <Row className="row-cols-1 row-cols-sm-2 row-cols-md-4 text-start mb-3">
          <Col>
            <div className="footer-links">
              <p>
                <a href="#" className="text-decoration-none text-white">
                  Audio and Subtitles
                </a>
              </p>
              <p>
                <a href="#" className="text-decoration-none text-white">
                  Media Center
                </a>
              </p>
              <p>
                <a href="#" className="text-decoration-none text-white">
                  Privacy
                </a>
              </p>
              <p>
                <a href="#" className="text-decoration-none text-white">
                  Contact us
                </a>
              </p>
            </div>
          </Col>
          <Col>
            <div className="footer-links">
              <p>
                <a href="#" className="text-decoration-none text-white">
                  Audio Description
                </a>
              </p>
              <p>
                <a href="#" className="text-decoration-none text-white">
                  Investor Relations
                </a>
              </p>
              <p>
                <a href="#" className="text-decoration-none text-white">
                  Legal Notices
                </a>
              </p>
            </div>
          </Col>
          <Col>
            <div className="footer-links">
              <p>
                <a href="#" className="text-decoration-none text-white">
                  Help Center
                </a>
              </p>
              <p>
                <a href="#" className="text-decoration-none text-white">
                  Jobs
                </a>
              </p>
              <p>
                <a href="#" className="text-decoration-none text-white">
                  Cookie Preferences
                </a>
              </p>
            </div>
          </Col>
          <Col>
            <div className="footer-links">
              <p>
                <a href="#" className="text-decoration-none text-white">
                  Gift Cards
                </a>
              </p>
              <p>
                <a href="#" className="text-decoration-none text-white">
                  Terms of Use
                </a>
              </p>
              <p>
                <a href="#" className="text-decoration-none text-white">
                  Corporate Information
                </a>
              </p>
            </div>
          </Col>
        </Row>

        <Row className="mb-2">
          <Col xs="auto">
            <Button variant="outline-light" size="sm" className="rounded-0">
              Service Code
            </Button>
          </Col>
        </Row>

        <Row>
          <Col className="text-white" style={{ fontSize: "0.8rem" }}>
            © 1997-2023 Netflix, Inc.
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default MyFooter;
