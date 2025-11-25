import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import axios from '../../utils/axios';
import { Link } from 'react-router-dom';
import './sign-in.css';
import { useParams } from 'react-router-dom';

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
  const { token } = useParams();
  const [resetpassword, setResetPassword] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  });
  const setField = (val, key) => {
    setResetPassword({ ...resetpassword, [key]: val });
  };
  console.log(token);
  const onResetPassword = async e => {
    try {
      e.preventDefault();
      setResetPassword({ ...resetpassword, token: token });
      const response = await axios.post('user/reset-password', resetpassword);
      //console.log(response);
      toast.success('Password Reset Successfully..!');

      navigate('/login');
    } catch (e) {
      //toast.error(e.message);
    }
  };
  return (
    <>
      <div className="wrapper">
        <h1>Reset Password</h1>
        <div className="input-box">
          <input
            type="text"
            placeholder="Email"
            onChange={e => setField(e.target.value, 'email')}
          ></input>
        </div>
        <div className="input-box">
          <input
            type="password"
            placeholder="Password"
            onChange={e => setField(e.target.value, 'password')}
          ></input>
        </div>
        <div className="input-box">
          <input
            type="text"
            placeholder="Confirm Password"
            onChange={e => setField(e.target.value, 'confirmPassword')}
          ></input>
        </div>
        <button className="btn" onClick={onResetPassword}>
          Reset Password
        </button>
        <div className="register-link">
          Do you have an account? <Link to="/login">Login</Link>
        </div>
      </div>
      <ToastContainer />
    </>
  );
};

export default SignIn;
