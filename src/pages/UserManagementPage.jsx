import React, { useState } from 'react';
import axios from 'axios';

const UserManagementPage = () => {
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(false);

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

  return (
    <div>
      <button onClick={fetchUserData}>Show All Users</button>
      {loading && <p>Loading...</p>}
      {userData.length > 0 && (
        <ul>
          {userData.map((user) => (
            <li key={user.id}>
              <strong>Name:</strong> {user.firstName} {user.lastName} |{' '}
              <strong>Email:</strong> {user.email} | <strong>Role:</strong> {user.role}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserManagementPage;