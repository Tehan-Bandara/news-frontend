import React from 'react';

const Profile = ({ user }) => {
  return (
    <div className="profile-page">
      <div className="container">
        <h1>User Profile</h1>
        {user ? (
          <div>
            <p>Welcome, {user.username}!</p>
            <p>Email: {user.email}</p>
            <p>Role: {user.role}</p>
          </div>
        ) : (
          <p>Please log in to view your profile.</p>
        )}
      </div>
    </div>
  );
};

export default Profile;