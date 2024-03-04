import axios from 'axios';
import React, { useState } from 'react';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import { useDispatch, useSelector } from 'react-redux';
import { selectFirstName, selectLastName, setFirstName, setLastName, setUser } from '../features/userSlice';
import { setProfilePicture } from '../features/personalInfoSlice';


/**
 * Login page.
 * Allows users to enter their email and password for authentication.
 * @component
 * @returns {JSX.Element}
 */

const LoginPage = () => {
  
  const loginPath = "http://localhost:8088/api/v1/auth/login";
  const yourUserInfoPath = "http://localhost:8088/api/v1/user/you";
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const setUserInfo = (data) => {
    dispatch(setFirstName(data.firstName));
    dispatch(setLastName(data.lastName));
    dispatch(setEmail(data.email));
    dispatch(setProfilePicture(data.profilePicture));
  };


  const retrieveUserData = (event) => {
    //event.preventDefault();

    console.log("############ JWT to be used to retrieve userdata is: " + Cookies.get('jwt'));
    //axios.withCredentials = true;
    axios
    .get(
      yourUserInfoPath,
      {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${Cookies.get('jwt')}`
        }
      })
    .then(response => {
      setUserInfo(response.data)

      toast.info(`You got logged in as ${response.data.firstName} ${response.data.lastName}`, {
        position: toast.POSITION.TOP_CENTER,
        autoClose: 3000,
        hideProgressBar: true,
        style: { background: 'lightgreen' }
      });
    })
    .catch(error => console.error(error));
  }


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
        console.log("################## jwt gets set to " + response.data.accessToken)
        Cookies.set('jwt', response.data.accessToken, { expires: 1, secure: true });
        retrieveUserData();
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