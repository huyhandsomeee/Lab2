import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

function Footer() {
    return (
        <footer className="bg-dark text-light border-top py-4 mt-5">
            <Container>
                <Row className="text-start">
                    <Col md={6} className="mb-3 mb-md-0">
                        <h5>CINEMA TICKET</h5>
                        <p className="mb-1">Student Name: Ngo Quang Huy</p>
                        <p className="mb-1">StudentID: HE190929</p>
                        <p className="mb-0">Class Name: FERBL5</p>
                    </Col>
                    <Col md={6}>
                        <h5>Contact Information</h5>
                        <p className="mb-1">Email Address: ngoquanghuy02052k5@gmail.com</p>
                        <p className="mb-0">
                            &copy; {new Date().getFullYear()} CINEMA TICKET. All rights reserved.
                        </p>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
}

export default Footer;
