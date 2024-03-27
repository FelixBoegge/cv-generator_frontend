import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import { setIsLoggedIn } from '../features/loggedInSlice';

const ChangePasswordPage = () => {
  let changePasswordPath = "http://localhost:8088/api/v1/user/you/PasswordChange";

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [passwordRequirementsMet, setPasswordRequirementsMet] = useState(false);
  const [passwordReset, setPasswordReset] = useState(false); 
  

  const handleNewPasswordSubmit = (event) => {
    event.preventDefault();

    // Validate password match
    if (newPassword !== confirmNewPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (!passwordRequirementsMet) {
        toast.error("Password must meet the requirements");
        return;
      }

    let passwordData = {}
    if (passwordReset) {
      console.log(Cookies.get('securityQuestion'))
      passwordData = {        
        secretQuestion: Cookies.get('securityQuestion'),
        secretAnswer: Cookies.get('securityAnswer'),        
        newPassword: newPassword,
        confirmNewPassword: confirmNewPassword
      }
      changePasswordPath='http://localhost:8088/api/v1/user/you/resetPassword'
    }
    else{ 
    passwordData = {
      oldPassword: oldPassword,
      newPassword: newPassword,
      confirmNewPassword: confirmNewPassword}
    };
    console.log(passwordData)
    axios
      .patch(
        changePasswordPath,
        passwordData,
        {
          headers: {
            "Content-Type": "application/json",
            'Authorization': `Bearer ${Cookies.get('jwt')}`
          },
        }
      )
      .then((response) => {
        toast.success("Password changed successfully", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 3000,
          hideProgressBar: true,
          style: { background: 'lightgreen' },
        });
        if (Cookies.get('passwordReset')) {
          Cookies.set('passwordReset', false);
          dispatch(setIsLoggedIn(false));
          navigate ("/");
        }
        else {
          navigate("/profile-page");
        }        
      })
      .catch((error) => {
        console.error("Error while changing password...", error);
      });
  }; 

  const handleNewPasswordChange = (e) => {
    const newPassword = e.target.value;

    // Password requirements: min 8 characters, min 1 small letter, 1 big letter, and 1 number
    const meetsRequirements =
      newPassword.length >= 8 &&
      /[a-z]/.test(newPassword) && // At least 1 small letter
      /[A-Z]/.test(newPassword) && // At least 1 big letter
      /\d/.test(newPassword);      // At least 1 number

    setPasswordRequirementsMet(meetsRequirements);
    setNewPassword(newPassword);
  };
  useEffect(()=>{
    console.log(Cookies.get('securityAnswer'))
    setPasswordReset(Cookies.get('securityAnswer')!=undefined)
    },[])


  return (
    <Container style={{paddingTop: "100px"}}>
      <Row className="justify-content-md-center">
        <Col xs={12} md={6}>
          <h2> Please change your Password</h2>
          <Form  onSubmit={handleNewPasswordSubmit}>
            {!passwordReset && (
            <Form.Group controlId="formBasicOldPassword" style={{ marginBottom: '20px', marginTop: "20px" }}>
              <Form.Label>Old Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter old password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
              />
            </Form.Group>
            )}
            

          <Form.Group controlId="formBasicNewPassword" style={{ marginBottom: '20px' }}>
              <Form.Label>New Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={handleNewPasswordChange}
              />
              {(!passwordRequirementsMet && newPassword !== '') && (
                <Form.Text style={{ color: 'red' }}>
                  Password must meet the requirements: 8 characters, 1 small letter, 1 big letter, 1 number.
                </Form.Text>
              )}
            </Form.Group>

            <Form.Group controlId="formBasicConfirmNewPassword" style={{ marginBottom: '20px' }}>
              <Form.Label>Confirm New Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Confirm new password"
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
              />
              {(newPassword !== confirmNewPassword && confirmNewPassword !== '') && (
                <Form.Text style={{ color: 'red' }}>
                  Passwords do not match.
                </Form.Text>
              )}
            </Form.Group>

            <Button variant="primary" type="submit" style={{ marginBottom: '10px' }}>
              Change Password
            </Button>
          </Form>
          <Link to="/profile-page">Go back to Profile Page</Link>
        </Col>
      </Row>
    </Container>
  );
};

export default ChangePasswordPage;