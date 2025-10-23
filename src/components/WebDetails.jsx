import React from 'react';
import { format } from 'date-fns';
import logo from "../assets/logo.png";


const WebDetails = () => {
    return (
        <div className="flex items-center justify-center flex-col">
        <img src={logo} alt="" />
        <p className="text-info mt-2">Journalism Without Fear or Favour</p>
        <p className="text-info font-medium">
          {format(new Date(), "EEEE, MMMM dd, yyyy")}
        </p>
      </div>
    );
};

export default WebDetails;