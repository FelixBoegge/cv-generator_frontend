import axios from 'axios';
import React, { useState } from 'react';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { toast } from "react-toastify";
import { setToken } from '../features/authSlice';
import { useNavigate } from 'react-router-dom';

/**
 * Login page.
 * Allows users to enter their email and password for authentication.
 * @component
 * @returns {JSX.Element}
 */

const LoginPage = () => {
  
  const loginPath = "http://localhost:8088/api/v1/auth/login";
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (event) => {
    event.preventDefault();
    
  //######################################################################
  // in progress
    const credentials = {
      email: email,
      password: password
    }

    axios
      .post(
        loginPath,
        credentials,
        {
          headers: {
            "Content-Type": "application/json",
          }})
      .then(response => {

        dispatch(setToken(response.data.accessToken));
        /* toast.info(`You got logged in as ${response.data.firstName} ${response.data.lastName}`, {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 2000,
          hideProgressBar: true,
          style: { background: 'lightgreen' }
        }); */
        toast.info(`Here is your JWT: ${response.data.accessToken}`, {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 4000,
          hideProgressBar: true,
          style: { background: 'lightgreen' }
        });
        navigate("/");
      })
      .catch((error) => {
        console.error("Error while loggin in...", error);
        toast.error("Login failed. Please check your credentials and try again.", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 4000,
          hideProgressBar: true,
          style: { background: 'lightcoral' }
        });
      });
  //######################################################################
  };

  return (
    <Container>
      <Row className="justify-content-md-center">
        <Col xs={12} md={6}>
          <Form onSubmit={handleLogin}>
            <Form.Group controlId="formBasicEmail" style={{ marginBottom: '20px' }}>
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Form.Group>

            <Form.Group controlId="formBasicPassword" style={{ marginBottom: '20px' }}>
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Form.Group>

            <Button variant="primary" type="submit">
              Login
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default LoginPage;