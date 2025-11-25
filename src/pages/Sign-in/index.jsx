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
  const [login, setLogin] = useState({ email: '', password: '' });
  const setField = (val, key) => {
    setLogin({ ...login, [key]: val });
  };

  const onLogin = async e => {
    try {
      e.preventDefault();
      const response = await axios.post('user/login', login);
      toast.success('Loged In Successfully..!');
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('userId', response.data.id);
      localStorage.setItem('name', response.data.name);

      navigate('/');
    } catch (e) {
      toast.error(e.message);
    }
  };
  return (
    <>
      <div className="wrapper">
        <h1>Login</h1>
        <div className="input-box">
          <input
            type="text"
            placeholder="Username"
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
        <div className="remember-forgot">
          <label>
            <input type="checkbox"></input>Remember me
          </label>
          <Link to="/forget-password">Forgot password</Link>
        </div>
        <button className="btn" onClick={onLogin}>
          Login
        </button>
        <div className="register-link">
          Don't have an account? <Link to="/sign-up">Sign Up</Link>
        </div>
      </div>
      <ToastContainer />
    </>
  );
};

export default SignIn;
