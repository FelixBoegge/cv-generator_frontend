import axios from 'axios';
import React, { useState } from 'react';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import LinkButtonAtom from "../components/Atoms/LinkButtonAtom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeftLong } from "@fortawesome/free-solid-svg-icons";

import { Link } from 'react-router-dom';


/**
 * Registration page.
 * Allows users to register by providing email, first name, last name, and password.
 * @component
 * @returns {JSX.Element}
 */

const RegistrationPage = () => {
  
  const registrationPath = "http://localhost:8088/api/v1/user/register";

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleRegistration = (event) => {
    event.preventDefault();

  // Validate empty fields
  if (!email || !firstName || !lastName || !password) {
    toast.error("Please fill in all required fields.", {
      position: toast.POSITION.TOP_CENTER,
      autoClose: 3000,
      hideProgressBar: true,
      style: { background: 'grey', color: 'white' }
    });
    return;
  }
    // Validate password match
    if (password !== confirmPassword) {
      toast.error("Passwords do not match!", {
        position: toast.POSITION.TOP_CENTER,
        autoClose: 3000,
        hideProgressBar: true,
        style: { background: 'grey', color: 'white' }
      });
      return;
    }

    const userData = {
      email: email,
      firstName: firstName,
      lastName: lastName,
      password: password,
      role: "ROLE_CONSULTANT"
    };

    axios
    .post(
      registrationPath,
      userData,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    )
    .then((response) => {
      toast.success("Registration successful! Please log in.", {
        position: toast.POSITION.TOP_CENTER,
        autoClose: 3000,
        hideProgressBar: true,
        style: { background: 'grey', color: 'white' }
      });

      // Redirect to login page or show a login form
      navigate("/login");
    })
    .catch((error) => {
      console.error("Error while registering...", error);
    });
};

const [passwordRequirementsMet, setPasswordRequirementsMet] = useState(false);

const handlePasswordChange = (e) => {
  const newPassword = e.target.value;

  // Password requirements: min 8 characters, min 1 small letter, 1 big letter, and 1 number
  const meetsRequirements =
    newPassword.length >= 8 &&
    /[a-z]/.test(newPassword) && // At least 1 small letter
    /[A-Z]/.test(newPassword) && // At least 1 big letter
    /\d/.test(newPassword);      // At least 1 number

  setPasswordRequirementsMet(meetsRequirements);
  setPassword(newPassword);
};




  return (
    <Container style={{paddingTop: "40px"}}>
      <Row className="justify-content-md-center">
        <Col xs={12} md={6}>
          <h2> Register</h2>
          <Form onSubmit={handleRegistration}>
            <Form.Group controlId="formBasicEmail" style={{ marginBottom: '20px', marginTop: "20px" }}>
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Form.Group>

            <Form.Group controlId="formBasicFirstName" style={{ marginBottom: '20px' }}>
              <Form.Label>First Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter first name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </Form.Group>

            <Form.Group controlId="formBasicLastName" style={{ marginBottom: '20px' }}>
              <Form.Label>Last Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter last name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </Form.Group>

            <Form.Group controlId="formBasicPassword" style={{ marginBottom: '20px' }}>
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Password (8 characters, 1 small letter, 1 big letter, 1 number)"
                value={password}
                onChange={handlePasswordChange}
                />
                {(!passwordRequirementsMet && password !== '') && (
                  <Form.Text style={{ color: 'red' }}>
                   required: 8 characters, 1 small letter, 1 big letter, 1 number.
                  </Form.Text>
                )}
            </Form.Group>

            <Form.Group controlId="formBasicConfirmPassword" style={{ marginBottom: '20px' }}>
              <Form.Label>Confirm Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
                {(password !== confirmPassword && confirmPassword !== '') && (
                    <Form.Text style={{ color: 'red' }}>
                      Passwords do not match.
                    </Form.Text>
                  )}

            </Form.Group>

            <LinkButtonAtom
              textOnButton="Homepage"
              iconLeft={<FontAwesomeIcon icon={faArrowLeftLong} />}
              address="/"
              id="backHomepageButton"
              style={{marginRight: "20px"}}
            />

            <Button variant="primary" type="submit">
              Register
            </Button>
          </Form>
          <p style={{ marginTop: '20px' }}>
          Already have an account? <Link to="/login">Log in instead</Link>
        </p>
        </Col>
      </Row>
    </Container>
  );
};

export default RegistrationPage;