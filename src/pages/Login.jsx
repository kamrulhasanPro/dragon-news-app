import React, { useState } from "react";
import { IoEye, IoEyeOff } from "react-icons/io5";
import { Link, useLocation, useNavigate } from "react-router";
import {useAuth} from '../hooks/useAuth';
import { toast } from "react-toastify";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const {loginUser} = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const loginSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    // console.log(email, password);

    //login
    loginUser(email, password)
    .then(() => {
      toast.success('login Success')
      navigate(location?.state || '/')
    })
    .catch(err => {
      console.log(err);
      toast.error(err.code)
    })

  }

  return (
    <div className="max-w-[600px] mx-auto bg-white p-10 rounded-md mt-2.5">
      <p className="text-center text-4xl font-semibold">Login your account</p>
      <hr className="my-10 border-1 border-base-200" />
      <form onSubmit={loginSubmit} className="flex flex-col">
        {/* email */}
        <label
          className="text-xl text-primary font-semibold mb-2 mt-5"
          htmlFor="email"
        >
          Email Address
        </label>
        <input
          className="my-input"
          type="email"
          name="email"
          id="email"
          autoComplete="email"
          placeholder="Enter your email address"
        />

        {/* password */}
        <label
          className="text-xl text-primary font-semibold mb-2 mt-5 relative"
          htmlFor="password"
        >
          Password
          <div
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-0 p-4 -bottom-15.5 cursor-pointer"
          >
            {showPassword ? <IoEye /> : <IoEyeOff />}
          </div>
        </label>
        <input
          className="my-input !pr-12"
          type={showPassword ? "text" : "password"}
          name="password"
          id="password"
          autoComplete="password"
          placeholder="Enter your password"
        />

        {/* forget */}
        <p className="hover:underline cursor-pointer mt-2 text-info inline">
          Forget Password
        </p>

        <button className="btn btn-primary text-xl  mt-5">Login</button>
      </form>

      {/* don't account */}
      <p className="text-center mt-5">
        don't Have An Account ?{" "}
        <Link to={"/register"} className="text-secondary">
          Register
        </Link>
      </p>
    </div>
  );
};

export default Login;
