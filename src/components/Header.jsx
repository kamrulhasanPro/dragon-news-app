import React from "react";
import Marquee from "react-fast-marquee";
import Navbar from "./Navbar";
import WebDetails from "./WebDetails";
const Header = () => {
  return (
    <section>
      {/* name and date */}
      <WebDetails/>      

      {/* latest */}
      <div className="bg-base-300 p-4 flex items-center gap-4 mt-7 mb-5">
        <button className="bg-secondary text-white rounded-none py-1.5 px-4 cursor-pointer text-medium text-xl">
          Latest
        </button>
        <Marquee pauseOnHover>
          <p className="text-primary text-lg font-semibold">
            Match Highlights: Lorem ipsum dolor sit amet consectetur
            adipisicing. vs Spain as...
          </p>
          <p className="ml-10 text-primary text-lg font-semibold">
            Kmarul Highlights: Germany vs Spain — as it happened ! Lorem ipsum
            dolor sit amet consectetur adipisicing elit. Explicabo, laboriosam?
          </p>
        </Marquee>
      </div>

      {/* navbar */}
      <Navbar/>
    </section>
  );
};

export default Header;
