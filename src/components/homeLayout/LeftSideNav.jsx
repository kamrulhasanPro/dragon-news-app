import React, { Suspense } from "react";
import Category from "../category";

const LeftSideNav = () => {
  return (
    <>
      <p className="text-primary font-semibold text-xl mb-5">All Category</p>
      <Suspense fallback={<div className="flex items-center justify-center"><span className="loading loading-spinner loading-xl"></span></div>}>
        <Category />
      </Suspense>
    </>
  );
};

export default LeftSideNav;
