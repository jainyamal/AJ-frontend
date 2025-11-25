import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import axios from '../../utils/axios';
import { Link } from 'react-router-dom';
import './sign-in.css';

const SignIn = () => {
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
  const [forgetpassword, setForgetPassword] = useState({ email: '' });
  const setField = (val, key) => {
    setForgetPassword({ ...forgetpassword, [key]: val });
  };

  const onForgetPassword = async e => {
    try {
      e.preventDefault();
      // console.log()
      const response = await axios.post('user/forget-password', forgetpassword);
      toast.success('Check your email & reset password..!');
    } catch (e) {
      //toast.error(e.message);
    }
  };
  return (
    <>
      <div className="wrapper">
        <h1>Forgot Password</h1>
        <div className="input-box">
          <input
            type="text"
            placeholder="Email"
            onChange={e => setField(e.target.value, 'email')}
          ></input>
        </div>

        <button className="btn" onClick={onForgetPassword}>
          Submit
        </button>
        <div className="register-link">
          Remember your password? <Link to="/login">Sign In</Link>
        </div>
      </div>
      <ToastContainer />
    </>
  );
};

export default SignIn;
