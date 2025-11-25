import Navbar from '../../components/Navbar';
import { Link } from 'react-router-dom';
import logo from '../../assets/ecom.jpg';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import axios from '../../utils/axios';
import './sign-up.css';

const SignUp = () => {
  useEffect(() => {
    document.body.style.display = 'flex'; // Light blue background
    document.body.style.justifyContent = 'center';
    document.body.style.alignItems = 'center';
    document.body.style.minHeight = '100vh';
    document.body.style.background =
      "url('https://i.pinimg.com/originals/d7/b9/0c/d7b90cc80898e8823455a127945719af.jpg')";
    document.body.style.backgroundRepeat = 'no-repeat';
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundPosition = 'center';

    return () => {
      document.body.style.display = ''; // Light blue background
      document.body.style.justifyContent = '';
      document.body.style.alignItems = '';
      document.body.style.minHeight = '';
      document.body.style.backgroundSize = '';
      document.body.style.backgroundPosition = '';
      document.body.style.background = '';
    };
  }, []);
  const navigate = useNavigate();
  const [data, setData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const setField = (val, key) => {
    setData({ ...data, [key]: val });
  };

  const onSignup = async () => {
    try {
      const response = await axios.post('user/sign-up', data);
      toast.success('Your Account Created.. please Login ..!');
      navigate('/login');
    } catch (e) {
      toast.error(e.message);
    }
  };
  return (
    <>
      <div className="signup-wrapper">
        <h1>Sign Up</h1>
        <div className="input-box">
          <input
            required="required"
            type="text"
            placeholder="Name"
            onChange={e => setField(e.target.value, 'name')}
          />
        </div>
        <div className="input-box">
          <input
            type="text"
            placeholder="Email"
            onChange={e => setField(e.target.value, 'email')}
          />
        </div>
        <div className="input-box">
          <input
            type="password"
            placeholder="Password"
            onChange={e => setField(e.target.value, 'password')}
          />
        </div>
        <div className="input-box">
          <input
            type="text"
            placeholder="Confirm Password"
            onChange={e => setField(e.target.value, 'confirmPassword')}
          />
        </div>
        <button className="btn" onClick={onSignup}>
          Sign Up
        </button>
        <div className="register-link">
          You have account ? <Link to="/login">Login</Link>
        </div>
      </div>
      <ToastContainer />
    </>
  );
};

export default SignUp;
