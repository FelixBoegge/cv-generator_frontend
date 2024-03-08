import React from 'react';
import { Navbar, Container, Nav, NavDropdown } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const NavTopbar = () => {
  const isLoggedIn = useSelector((state) => state.loggedIn);
  const user = useSelector((state) => state.user); // Replace with the correct selector for your user object

  const handleLogout = () => {
    // Dispatch logout action to clear authentication state
   // dispatch(logoutUser());
  }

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
          <Nav className="mr-auto">
            {/* Link to Users page */}
            <Nav.Link as={Link} to="/users">
              Users dashboard
            </Nav.Link>
          </Nav>

          {/* Right-aligned dropdown menu */}
          <Nav className="ml-auto">
            {isLoggedIn ? (
              <NavDropdown title={user ? <strong>{`${user.firstName} ${user.lastName}`}</strong> : 'Account'} id="basic-nav-dropdown">
                <NavDropdown.Item id="navbarDropdownLogout" onClick={handleLogout}>
                  Logout
                </NavDropdown.Item>
              </NavDropdown>
            ) : (
              <NavDropdown title="Account" id="basic-nav-dropdown">
                <NavDropdown.Item id="navbarDropdownLogin" as={Link} to="/login">
                  Login
                </NavDropdown.Item>
                <NavDropdown.Item id="navbarDropdownRegister" as={Link} to="/registration">
                  Register
                </NavDropdown.Item>
              </NavDropdown>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavTopbar;