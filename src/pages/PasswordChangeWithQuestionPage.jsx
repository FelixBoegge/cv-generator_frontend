import axios from 'axios';
import React, { useState } from 'react';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { setIsLoggedIn } from '../features/loggedInSlice';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import LinkButtonAtom from "../components/Atoms/LinkButtonAtom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeftLong } from "@fortawesome/free-solid-svg-icons";
import Cookies from 'js-cookie';

const PasswordChangeWithQuestionPage = () => {
  const fetchSecurityQuestionPath = "http://localhost:8088/api/v1/user/securityQuestion";//change to correct path (create it first!!!)
  const resetPasswordPath = "http://localhost:8088/api/v1/user/resetPassword";

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [securityQuestion, setSecurityQuestion] = useState('');
  const [securityQuestionId, setSecurityQuestionId] = useState('');
  const [securityAnswer, setSecurityAnswer] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showSecurityQuestion, setShowSecurityQuestion] = useState(false);
  const [showPasswordFields, setShowPasswordFields] = useState(false);

  const handleSendEmail = (event) => {
    event.preventDefault();

    if (!email || !email.includes('@') || !email.includes('.')) {
        toast.error("Please give a valid email.", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 3000,
          hideProgressBar: true,
          style: { background: 'grey', color: 'white' }
        });
        return;
      }

    // Fetch security question for the provided email
    axios.get(fetchSecurityQuestionPath, { params: { email: email } })
      .then(response => {        
        axios.get("http://localhost:8088/api/v1/user/questions/get?SecretQuestion="+response.data)
        .then(questionResponse => {          
          setSecurityQuestion(questionResponse.data);
        })
        setSecurityQuestionId(response.data)
        setShowSecurityQuestion(true);
      })
      .catch(error => {
        console.error("Error fetching security question: ", error);
        toast.error("email was not found.")
      });
  };

  const handleSecurityQuestionSubmit = (event) => {
    event.preventDefault();
    const credentials = {
      email: email,
      password: securityAnswer
    }
    axios.post(
      "http://localhost:8088/api/v1/auth/login",
      credentials,
      {
        headers: {
          "Content-Type": "application/json",
        }}
    )
    .then(response => {
      Cookies.set('jwt', response.data.accessToken, { expires: 1, secure: true });
      Cookies.set('securityAnswer', securityAnswer, { secure: true });
      Cookies.set('securityQuestion', securityQuestionId, { secure: true });
      Cookies.set('passwordReset', true, {secure : true});
      dispatch(setIsLoggedIn(true));     

      toast.success("Successfully answered, logging in", {
        position: toast.POSITION.TOP_CENTER,
        autoClose: 3000,
        hideProgressBar: true,
        style: { background: 'grey', color: 'white' }
      });

      navigate("/password-change");
    })
    .catch(error => {
      toast.error("Security answer does not match. Try again!", {
        position: toast.POSITION.TOP_CENTER,
        autoClose: 3000,
        hideProgressBar: true,
        style: { background: 'grey', color: 'white' }
      });
    });
    // Validate security answer
    // For demonstration, let's assume the answer is always correct
    /* const isAnswerCorrect = true;//!!!CHANGE THIS LATER!

    if (isAnswerCorrect) {
      setShowPasswordFields(true);
    } else {
      toast.error("Incorrect answer to security question");
    } */
  };

  const handleResetPasswordSubmit = (event) => {
    event.preventDefault();

    // Validate password match
    if (newPassword !== confirmNewPassword) {
      toast.error("Passwords do not match");
      return;
    }

    // Send request to reset password
    axios.patch(resetPasswordPath, { email: email, newPassword: newPassword })
      .then((response) => {
        toast.success("Password reset successfully", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 3000,
          hideProgressBar: true,
          style: { background: 'lightgreen' },
        });
        navigate("/profile-page");
      })
      .catch((error) => {
        console.error("Error while resetting password...", error);
      });
  }; 

  return (
    <Container style={{paddingTop: "100px"}}>
      <Row className="justify-content-md-center">
        <Col xs={12} md={6}>
          <h2> Reset Your Password</h2>
          <Form onSubmit={showSecurityQuestion ? handleSecurityQuestionSubmit : handleSendEmail}>
            {!showSecurityQuestion && (
              <Form.Group controlId="formEmail" style={{ marginBottom: '20px', marginTop: "20px" }}>
                <Form.Label>Email Address:</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Button variant="primary" type="submit" style={{ marginTop: '10px' }}>
                  Send
                </Button>
              </Form.Group>
            )}

            {showSecurityQuestion && (
              <>
                <Form.Group controlId="formSecurityQuestion" style={{ marginBottom: '20px' }}>
                  <Form.Label>Security Question:</Form.Label>
                  <Form.Control
                    type="text"
                    value={securityQuestion}
                    readOnly
                  />
                  <Form.Label>Answer:</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter your answer"
                    value={securityAnswer}
                    onChange={(e) => setSecurityAnswer(e.target.value)}
                  />
                </Form.Group>

                <Button variant="primary" type="submit" style={{ marginBottom: '10px' }}>
                  Submit Answer
                </Button>
              </>
            )}

            {showPasswordFields && (
              <>
                <Form.Group controlId="formBasicNewPassword" style={{ marginBottom: '20px' }}>
                  <Form.Label>New Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                </Form.Group>

                <Form.Group controlId="formBasicConfirmNewPassword" style={{ marginBottom: '20px' }}>
                  <Form.Label>Confirm New Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Confirm new password"
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                  />           
                        
                </Form.Group>
                    <Button variant="primary" type="submit" style={{ marginBottom: '10px' }}>
                  Reset Password
                    </Button>

              </>
            )}

                 <LinkButtonAtom
                            textOnButton="Homepage"
                            iconLeft={<FontAwesomeIcon icon={faArrowLeftLong} />}
                            address="/"
                            id="backHomepageButton"
                            style={{marginRight: "20px"}}
                            />

                <LinkButtonAtom
              textOnButton="Log in instead"
              //iconRight={<FontAwesomeIcon icon={faArrowRightLong} />}
              address="/login"
              id="backHomepageButton"
              className="btn btn-outline-primary col-lg-3"
              style={{marginLeft: "20px"}}
            />



          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default PasswordChangeWithQuestionPage;