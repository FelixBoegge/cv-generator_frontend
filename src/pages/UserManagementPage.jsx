import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Button, Form, Table } from 'react-bootstrap';
import { ButtonGroup } from 'react-bootstrap';

const UserManagementPage = () => {
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchFirstName, setSearchFirstName] = useState('');
  const [searchLastName, setSearchLastName] = useState('');
  const [editingUserId, setEditingUserId] = useState(null);
  const [editFormData, setEditFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    role: '',
  });

  useEffect(() => {
    if (editingUserId !== null) {
      const userToEdit = userData.find(user => user.id === editingUserId);

      if (userToEdit) {
        setEditFormData({
          firstName: userToEdit.firstName,
          lastName: userToEdit.lastName,
          email: userToEdit.email,
          role: userToEdit.role,
        });
      }
    }
  }, [editingUserId, userData]);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:8088/api/v1/user');
      setUserData(response.data);
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:8088/api/v1/user/name/${searchFirstName}${searchLastName}');
      setUserData(response.data);
    } catch (error) {
      console.error('Error searching user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditUser = (userId) => {
    setEditingUserId(userId);
    console.log('Editing user with ID ${userId}');
  };

  /* const handleSaveChanges = async () => {
    try {
      setLoading(true);
      const response = await axios.put('http://localhost:8088/api/v1/user/${editingUserId}', editFormData);
      console.log('User data updated:', response.data);
      // Reset editing state after successful update
      setEditingUserId(null);
      setEditFormData({
        firstName: '',
        lastName: '',
        email: '',
        role: '',
      });
      // Fetch updated user data
      fetchUserData();
    } catch (error) {
      console.error('Error updating user data:', error);
    } finally {
      setLoading(false);
    }
  }; */


  /* const handleDeleteUser = async (userId, userName) => {
  // Display confirmation dialog
  const confirmed = window.confirm('Do you really want to remove the user "${userName}"?');

  if (!confirmed) {
    // If user cancels the deletion, do nothing
    return;
  }
    try {
      setLoading(true);
      await axios.delete('http://localhost:8088/api/v1/user/${userId}');
      console.log('User with ID ${userId} deleted');
      // Fetch updated user data after deletion
      fetchUserData();
    } catch (error) {
      console.error('Error deleting user:', error);
    } finally {
      setLoading(false);
    }
  }; */


  return (
    <div>
      <h3> User search:</h3>
      <div className="d-flex mb-3">
        <Form inline className="mb-3">
          <div className="d-flex">
            <Form.Group controlId="formFirstName" className="mr-2">
              <Form.Control
                type="text"
                placeholder="First Name"
                value={searchFirstName}
                onChange={(e) => setSearchFirstName(e.target.value)}
              />
            </Form.Group>
            <Form.Group controlId="formLastName" className="mr-2">
              <Form.Control
                type="text"
                placeholder="Last Name"
                value={searchLastName}
                onChange={(e) => setSearchLastName(e.target.value)}
              />
            </Form.Group>
            <Button variant="primary" onClick={handleSearch}>
              Search
            </Button>
          </div>
        </Form>
        </div>
        <div>
        <Button variant="primary" onClick={fetchUserData}>
          Show All Users
        </Button>
      </div>

      {loading && <p>Loading...</p>}

      {userData.length > 0 && (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {userData.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{`${user.firstName} ${user.lastName}`}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>
                {editingUserId === user.id ? (
                    <>
                      <Button variant="success" /* onClick={handleSaveChanges} */ className="mr-2">
                        Save Changes
                      </Button>
                      <Button variant="secondary" onClick={() => setEditingUserId(null)}>
                        Cancel
                      </Button>
                      </>
                  ) : (
                    <>

                  <Button variant="info" onClick={() => handleEditUser(user.id)} className="mr-2">
                    Edit
                  </Button>
                  <Button variant="danger" /* onClick={() => handleDeleteUser(user.id, `${user.firstName} ${user.lastName}`)} */>
                     Delete
                  </Button>
                  </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}


    </div>//Parent div
  );


  
};
export default UserManagementPage;