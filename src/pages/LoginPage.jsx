import axios from 'axios';
import React, { useState } from 'react';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import { toast } from "react-toastify";
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setIsLoggedIn } from '../features/loggedInSlice';
import { setProfilePicture, setUserData } from '../features/userSlice';
import { setLoadedCvs } from '../features/loadedCvsSlice';
import LinkButtonAtom from "../components/Atoms/LinkButtonAtom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeftLong } from "@fortawesome/free-solid-svg-icons";

import Cookies from 'js-cookie';


/**
 * Login page.
 * Allows users to enter their email and password for authentication.
 * @component
 * @returns {JSX.Element}
 */

const LoginPage = () => {
  
  const loginPath = "http://localhost:8088/api/v1/auth/login";
  const yourUserInfoPath = "http://localhost:8088/api/v1/user/you";
  const yourProfilePicturePath = "http://localhost:8088/api/v1/profile-picture";
  const yourCvsPath = "http://localhost:8088/api/v1/cv-template/your-cvs";
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // retrieve user data from database
  const retrieveYourUserDataFromDatabase = () => {
    axios
      .get(yourUserInfoPath, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${Cookies.get('jwt')}`
        }
      })
      .then((response) => {
        const loadedUserData = response.data;
        loadedUserData.profilePicture = null;
        dispatch(setUserData(loadedUserData));
      })
      .catch((error) => console.error("User Info could not be retrieved", error));

    /* axios
      .get(yourProfilePicturePath, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${Cookies.get('jwt')}`
        }
      })
      .then((response) => {
        if (response.data.length !== 0) {
          // encode received profile picture to base64 for image visualization in frontend
          const reader = new FileReader();
          reader.onload = async () => {
            const base64EncodedImage = reader.result.split(",")[1];
            dispatch(setProfilePicture(`data:image/png;base64,${base64EncodedImage}`));
          };
          reader.readAsDataURL(response.data);
        }
      })
      .catch((error) => console.error("Profile Picture could not be retrieved", error)); */

  };

    // retrieve CVs from database
    const retrieveYourCVsFromDatabase = () => {
      axios
          .get(yourCvsPath, {
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${Cookies.get('jwt')}`
            },
          })
          .then((response) => {
            dispatch(setLoadedCvs(response.data));
          })
          .catch((error) => console.error("CVs could not be retrieved.", error));
    };

  // handle login
  const handleLogin = (event) => {
    event.preventDefault();
    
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
        Cookies.set('jwt', response.data.accessToken, { expires: 1, secure: true });
        dispatch(setIsLoggedIn(true));
        retrieveYourUserDataFromDatabase();
        retrieveYourCVsFromDatabase();

        toast.success("Successfully logged in", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 3000,
          hideProgressBar: true,
          style: { background: 'grey', color: 'white' }
        });

        navigate("/");
      })  
      .catch((error) => {
        toast.error("Login failed. Please check your credentials and try again!", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 3000,
          hideProgressBar: true,
          style: { background: 'grey', color: 'white' }
        });
      });
  };


  return (
    <Container style={{paddingTop: "100px"}}>
      <Row className="justify-content-md-center">

        <Col xs={12} md={6}>
                 <h2> Log in</h2>
          <Form onSubmit={handleLogin}>
          <div style={{ border: '3px solid #ccc', padding: '10px', borderRadius: '10px', marginBottom: '20px', marginTop: "20px" }}>
            <Form.Group controlId="formBasicEmail" style={{ marginBottom: '20px', marginTop: "0px" }}>
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Form.Group>

            <Form.Group controlId="formBasicPassword" style={{ marginBottom: '0px' }}>
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Form.Group>
              </div>

            {/* Buttons */}
              <div>
            <LinkButtonAtom
              textOnButton="Homepage"
              iconLeft={<FontAwesomeIcon icon={faArrowLeftLong} />}
              address="/"
              id="backHomepageButton"
              style={{marginRight: "20px"}}
            />

            <Button variant="primary" type="submit">
              Login
            </Button>

            <LinkButtonAtom type="button" 
            className="btn btn-outline-secondary" 
            style={{marginLeft: "20px", marginRight: "0px"}}
            address="/password-reset"
              textOnButton="forgot password?" />


            <LinkButtonAtom
              textOnButton="register instead"
              //iconRight={<FontAwesomeIcon icon={faArrowRightLong} />}
              address="/registration"
              id=""
              className="btn btn-outline-primary col-lg-3"
              style={{marginLeft: "20px"}}
            />


            </div>
          </Form>
          {/*
          <p style={{ marginTop: '20px' }}>
            Don't have an account? <Link to="/registration">Register</Link> instead
          </p>*/}
        </Col>
      </Row>
    </Container>
  );
};

export default LoginPage;