import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import LinkButtonAtom from "../components/Atoms/LinkButtonAtom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeftLong, faArrowRightLong } from "@fortawesome/free-solid-svg-icons";
import { Link } from 'react-router-dom';


/**
 * Registration page.
 * Allows users to register by providing email, first name, last name, and password.
 * @component
 * @returns {JSX.Element}
 */

const RegistrationPage = () => {
  
  const registrationPath = "http://localhost:8088/api/v1/user/register";
  const questionsPath = "http://localhost:8088/api/v1/user/questions";

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [selectedQuestion, setSelectedQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [passwordRequirementsMet, setPasswordRequirementsMet] = useState(false);
  const [securityQuestions, setSecurityQuestions] = useState([]);
  const [securityQuestionsId, setSecurityQuestionsId] = useState([]);

  const securityQuestions2 = [//delete this later and switch to securityQuestions!!!!!!
    { id: 1, text: "These are the hard coded question, please exchange to the ones fetched from the API later!!!" },
    { id: 2, text: "What city were you born in?" },
    { id: 3, text: "What is your favorite food?" },
    { id: 4, text: "What is the name of your favorite teacher?" },
    { id: 5, text: "What was the first concert you attended?" },
    { id: 6, text: "In what city did your parents meet?" },
    { id: 7, text: "What is the name of your favorite childhood friend?" },
    { id: 8, text: "What is the name of the street you grew up on?" },
    { id: 9, text: "What is your mother's maiden name?" },
  ];
  
  useEffect(() => {
    // Fetch security questions from API
    axios.get(questionsPath)//This is not working yet!!!!!
      .then(response => {        
        axios.get(questionsPath+'Id')
        .then(respId=>{
            setSecurityQuestionsId(respId.data)
        })
        setSecurityQuestions(response.data);
        console.log(securityQuestions)
      })      
      .catch(error => {
        console.error("Error fetching security questions:", error);
      });
  }, []);


  const handleQuestionChange = (event) => {
    console.log(event.target.value)
    setSelectedQuestion(event.target.value);
  };
  const handleAnswerChange = (event) => {
    setAnswer(event.target.value);
  };
  const handleRegistration = (event) => {
    event.preventDefault();

  // Validate empty fields
  if (!email || !firstName || !lastName || !password || !selectedQuestion || !answer) {
    toast.error("Please fill in all fields.", {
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
      role: "ROLE_CONSULTANT",
      securityQuestion: selectedQuestion,
      securityAnswer: answer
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
    <Container style={{paddingTop: "100px"}}>
      <Row className="justify-content-md-center">
        <Col xs={12} md={6}>
          <h2> Register</h2>
          <Form onSubmit={handleRegistration}>
          <div style={{ border: '3px solid #ccc', padding: '10px', borderRadius: '10px', marginBottom: '20px', marginTop: "20px" }}>
            <Form.Group controlId="formBasicEmail" style={{ marginBottom: '20px' }}>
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

            <Form.Group controlId="formBasicConfirmPassword" style={{ marginBottom: '0px' }}>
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
            </div>

     {/* Security question dropdown */}
    <div style={{ border: '3px solid #ccc', padding: '10px', borderRadius: '10px', marginBottom: '20px' }}>
     <Form.Group controlId="formBasicSecurityQuestion" style={{ marginBottom: '20px' }}>
 
          <Form.Label>Select Security Question</Form.Label>
          <Form.Control as="select" onChange={handleQuestionChange} value={selectedQuestion}>
            <option value="">Select a security question...</option>
            {securityQuestions.map((key ,value) => (
              <option key={value} value={securityQuestionsId[value]}>{key}</option>
            ))}
          </Form.Control>

        </Form.Group>

        {/* Security answer input */}
        <Form.Group controlId="formBasicSecurityAnswer">
          <Form.Label>Security Answer</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter security answer"
            value={answer}
            onChange={handleAnswerChange}
          />
        </Form.Group>
          </div>

          {/* Buttons */}
          <div className="justify-content-between">

            <LinkButtonAtom
              textOnButton="Homepage"
              iconLeft={<FontAwesomeIcon icon={faArrowLeftLong} />}
              address="/"
              id="backHomepageButton"
              style={{marginRight: "20px"}}
            />
      {/* Register Button */}
            <Button variant="primary" type="submit">
              Register
            </Button>

{/*

            <Button variant="primary" type="submit">
              Register
            </Button>

            <button type="button" 
            className="btn btn-outline-secondary" 
            style={{marginLeft: "20px", marginRight: "0px"}}
            address="/password-reset">
            forgot password?</button>*/}

            {false &&
              <LinkButtonAtom type="button" 
            className="btn btn-outline-secondary" 
            style={{marginLeft: "20px", marginRight: "0px"}}
            address="/password-reset"
              textOnButton="forgot password?" />
                    } 

            <LinkButtonAtom
              textOnButton="Log in instead"
              //iconRight={<FontAwesomeIcon icon={faArrowRightLong} />}
              address="/login"
              id="backHomepageButton"
              className="btn btn-outline-primary col-lg-3"
              style={{marginLeft: "20px"}}
            />
            </div>


          </Form>
          {/*
          <p style={{ marginTop: '20px' }}>
          Already have an account? <Link to="/login">Log in instead</Link>
          </p>*/}

        </Col>
      </Row>
    </Container>
  );
};

export default RegistrationPage;