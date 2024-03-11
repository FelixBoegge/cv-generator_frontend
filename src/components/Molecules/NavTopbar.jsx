import React from 'react';
import { Navbar, Container, Nav, NavDropdown } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setUserData } from '../../features/userSlice';
import { setIsLoggedIn } from '../../features/loggedInSlice';
import { setLoadedCvs } from '../../features/loadedCvsSlice';
import { toast } from 'react-toastify';
import Cookies from 'js-cookie';

const NavTopbar = () => {
  const dispatch = useDispatch();
  const isLoggedIn = useSelector((state) => state.loggedIn);
  const user = useSelector((state) => state.user);

  const handleLogout = () => {
    // Dispatch logout action to clear authentication state
    dispatch(setUserData({
      firstName: "",
      lastName: "",
      email: "",
      role: "",
      profilePicture: null
    }));
    dispatch(setLoadedCvs([]));
    dispatch(setIsLoggedIn(false));
    Cookies.remove('jwt');

    toast.success("Successfully logged out", {
      position: toast.POSITION.TOP_CENTER,
      autoClose: 3000,
      hideProgressBar: true,
      style: { background: 'grey', color: 'white' }
    });
  };

  return (
    <Navbar bg="light" expand="lg">
      <Container>
        <Navbar.Brand id="navbarBrand" as={Link} to="/">
          FDM CV Generator
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mr-auto">
            <Nav.Link as={Link} to="/users">
              Users dashboard
            </Nav.Link>
          </Nav>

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