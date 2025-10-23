import React from "react";
import ScrollLogin from "./ScrollLogin";
import FindUs from "./FindUs";
import QZone from "./QZone";
import bgPng from '../../assets/bg.png';
import { useAuth } from "../../hooks/useAuth";
const RightSide = () => {
  const {user} = useAuth()

  return (
    <div>
      {user ? '' : <ScrollLogin/>}
      <FindUs/>
      <QZone/>
      <div className="mt-4">
        <img src={bgPng} alt="" />
      </div>
    </div>
  );
};

export default RightSide;
