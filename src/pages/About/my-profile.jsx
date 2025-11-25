import React from 'react';
import './Profile.css'; // Import CSS for styling
import Navbar from '../../components/Navbar';
import CategoryNavbar from '../../components/NavbarCategory';
import axios from '../../utils/axios';
import { useState, useEffect } from 'react';

const Profile = () => {
  const [profile, setProfile] = useState({});
  const userId = localStorage.getItem('userId');
  const myProfile = async userId => {
    try {
      const response = await axios.get(`user/${userId}`);
      const data = response.data;
      setProfile(data);
    } catch (e) {
      //toast(e.message);
    }
  };
  useEffect(() => {
    myProfile(userId);
  }, [userId]);
  return (
    <>
      <Navbar></Navbar>
      <CategoryNavbar />
      <div className="profile-container">
        <div className="profile-card">
          <img
            src="http://localhost:5173/public/profile.webp"
            alt=""
            className="profile-picture"
          />
          <h2 className="profile-name">{profile.name}</h2>
          <p>{profile.email}</p>
          <p className="profile-bio">
            A passionate developer who loves building web applications and
            exploring new technologies.
          </p>
          <div className="profile-socials">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Twitter
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
