import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const FindUs = () => {
  return (
    <>
      {/* find us */}
      <div>
        <p className="text-primary font-semibold text-xl mb-2">Find Us On</p>
        <div className="border-1 border-base-200 rounded-sm overflow-hidden divide-base-200">
          <a
            href="https://www.facebook.com/mrkamrulmiazi"
            target="_blank"
            className="flex items-center gap-2 p-4 text-info"
          >
            <FaFacebookF
              className="bg-base-200 p-1.5 rounded-full"
              size={30}
              fill="indigo"
            />{" "}
            Facebook
          </a>
          <hr />
          <a
            href="https://www.facebook.com/mrkamrulmiazi"
            target="_blank"
            className="flex items-center gap-2 p-4 text-info"
          >
            <FaTwitter
              className="bg-base-200 p-1.5 rounded-full"
              size={30}
              fill="blue"
            />{" "}
            Twitter
          </a>
          <hr />
          <a
            href="https://www.instagram.com/kamrulhasanmiazi"
            target="_blank"
            className="flex items-center gap-2 p-4 text-info"
          >
            <FaInstagram
              className="bg-base-200 p-1.5 rounded-full"
              size={30}
              fill="#D82D7E"
            />{" "}
            Instagram
          </a>
        </div>
      </div>
    </>
  );
};

export default FindUs;
