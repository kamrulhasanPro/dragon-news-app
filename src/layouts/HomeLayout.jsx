import React from "react";
import Header from "../components/Header";
import MyContainer from "../components/MyContainer";
import { Outlet} from "react-router";
import LeftSideNav from "../components/homeLayout/LeftSideNav";
import RightSide from "../components/homeLayout/RightSide";

const HomeLayout = () => {
  
  return (
    <>
      <MyContainer className={"my-10"}>
        <header>
          <Header />
        </header>
        <main className="flex mt-15  justify-between gap-4 items-stretch">
          {/* left side nav */}
          <aside className="basis-[20%] sticky top-2 h-fit">
            <LeftSideNav />
          </aside>

          {/* main */}
          <div className="basis-[60%] h-screen sticky top-2 ">
            <Outlet />
          </div>

          {/* right side nav */}
          <aside className="basis-[20%] sticky top-2 h-fit">
            <RightSide />
          </aside>
        </main>
      </MyContainer>
    </>
  );
};

export default HomeLayout;
