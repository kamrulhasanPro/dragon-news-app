import React from "react";
import userPng from "../assets/user.png";
import MyLink from "./MyLink";
import { useAuth } from "../hooks/useAuth";
import { toast } from "react-toastify";

const Navbar = () => {
  const {user, signOutUser} = useAuth()

  const signOutClick = () => {
    signOutUser()
    .then(() => toast.success('Sign Out Success'))
    .catch(err => toast.error(err.code))
  }
  // console.log(user);
  return (
    //   navbar
    <nav className="flex items-center justify-between">
      <div className="flex-1"></div>
      <ul className="flex gap-4 flex-1 items-center  justify-center">
        <MyLink to={"/"}>Home</MyLink>
        <MyLink to={"/about"}>About</MyLink>
        <MyLink to={"/career"}>Career</MyLink>
      </ul>
      <ul className="flex flex-1 gap-2 items-center justify-end">
        <img className="rounded-full w-10 h-10" src={user ?user.photoURL : userPng} alt="" />
        {
          user 
          ? <button onClick={signOutClick} className="bg-primary pt-1.5 pb-2 px-7 text-white text-xl font-semibold cursor-pointer">
          Sign Out
        </button> 
          : <MyLink to={'/login'} className="bg-primary pt-1.5 pb-2 px-7 text-white text-xl font-semibold cursor-pointer">
          Login
        </MyLink>
        }
      </ul>
    </nav>
  );
};

export default Navbar;
