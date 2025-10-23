import React from "react";
import Navbar from "../components/Navbar";
import MyContainer from "../components/MyContainer";
import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <div className="bg-base-200 min-h-screen">
    <MyContainer className={'py-5'}>
      <header>
        <Navbar/>
      </header>
      <main>
        <Outlet/>
      </main>
    </MyContainer>
    </div>
  );
};

export default AuthLayout;
