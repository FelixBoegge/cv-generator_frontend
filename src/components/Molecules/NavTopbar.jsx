import React from 'react';
import { Navbar, Container, Nav, NavDropdown } from 'react-bootstrap';
import { Link } from 'react-router-dom';

/**
 * Code for top navigation bar.
 * Provides navigation to: homepage, login, registration page
 * @component
 * @returns {JSX.Element} - React element
 */

const NavTopbar = () => {
  return (
    <Navbar bg="light" expand="lg">
      <Container>
        {/* CV Generator Logo/Title */}
        <Navbar.Brand id="navbarBrand" as={Link} to="/">
          FDM CV Generator
        </Navbar.Brand>

        {/* Collapse button for smaller screens */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        {/* Navbar links */}
        <Navbar.Collapse id="basic-navbar-nav">
          {/* Left-aligned links */}
          <Nav className="mr-auto">hello</Nav>
          <Nav className="mr-auto">
            {/* Link to Users page */}
            <Nav.Link as={Link} to="/users">
              Users
            </Nav.Link>
          </Nav>

          {/* Right-aligned dropdown menu */}
          <Nav className="ml-auto">
            <NavDropdown title="Account" id="basic-nav-dropdown">
              <NavDropdown.Item id="navbarDropdownLogin" as={Link} to="/login">
                Login
              </NavDropdown.Item>
              <NavDropdown.Item id="navbarDropdownRegister" as={Link} to="/register">
                Register
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavTopbar;