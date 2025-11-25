import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import SignUp from './pages/Sign-up/';
import SignIn from './pages/Sign-in';
import ForgetPassword from './pages/Sign-in/forget-password';
import ResetPassword from './pages/Sign-in/reset-password';
import Home from './pages/Home';
import Products from './pages/Products';
import Detail from './pages/Details';
import CategoryProducts from './pages/Category';
import Homes from './pages/Home/home';
import PrivateRoute from './components/PrivateRoute';
import Cart from './pages/Cart';
import NewProduct from './pages/Products/new-product';
import MyProducts from './pages/Products/myproducts';
import About from './pages/About';
import Profile from './pages/About/my-profile';

function App() {
  return (
    <>
      <Routes>
        <Route element={<SignUp />} path="/sign-up"></Route>
        <Route element={<SignIn />} path="/login"></Route>
        <Route element={<ForgetPassword />} path="/forget-password"></Route>
        <Route
          element={<ResetPassword />}
          path="/reset-password/:token"
        ></Route>
        <Route element={<Homes />} path="/home"></Route>

        <Route element={<PrivateRoute />}>
          <Route element={<Home />} path="/"></Route>
          <Route element={<NewProduct />} path="/product"></Route>
          <Route element={<About />} path="/about"></Route>
          <Route element={<Products />} path="/products"></Route>
          <Route element={<MyProducts />} path="/my-products"></Route>
          <Route element={<Detail />} path="/product/:id"></Route>
          <Route element={<CategoryProducts />} path="/category/:id"></Route>
          <Route element={<Cart />} path="/cart"></Route>
          <Route element={<NewProduct />} path="/new-product/:id"></Route>
          <Route element={<Profile />} path="/profile"></Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
