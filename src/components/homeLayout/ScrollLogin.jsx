import React from "react";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
const ScrollLogin = () => {
  return (
    <>
      {/*scroll login */}
      <div>
        <p className="text-primary font-semibold text-xl mb-5">Login with</p>
        <div className="space-y-1.5 mb-7">
          <button className="btn btn-outline btn-secondary btn-block">
            <FcGoogle size={24} />
            Login with Google
          </button>
          <button className="btn btn-outline btn-primary btn-block">
            <FaGithub size={24} />
            Login with GitHub
          </button>
        </div>
      </div>
    </>
  );
};

export default ScrollLogin;
