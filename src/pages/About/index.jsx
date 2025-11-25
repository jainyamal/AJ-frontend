import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';
import Navbar from '../../components/Navbar';
import CategoryNavbar from '../../components/NavbarCategory';
import Footer from '../Footer';

const About = () => {
  return (
    <>
      <Navbar />
      <CategoryNavbar />
      <div style={{ textAlign: 'center', padding: '20px' }}>
        <h1>About Us</h1>
        <img
          src="https://via.placeholder.com/150"
          alt="About Us"
          style={{ borderRadius: '50%', margin: '20px 0' }}
        />
        <p>
          We are a passionate team committed to delivering the best experiences
          for our users.
        </p>
        <div>
          <FaFacebook style={{ margin: '0 10px' }} />
          <FaTwitter style={{ margin: '0 10px' }} />
          <FaInstagram style={{ margin: '0 10px' }} />
        </div>
      </div>
      <Footer />
    </>
  );
};

export default About;
