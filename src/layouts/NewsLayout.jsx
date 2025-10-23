import React, { useEffect, useState } from "react";
import WebDetails from "../components/WebDetails";
import MyContainer from "../components/MyContainer";
import NewsDetailsCard from "../pages/NewsDetailsCard";
import RightSide from "../components/homeLayout/RightSide";
import { useLoaderData, useParams } from "react-router";
import Spinner from "../components/Spinner";

const NewsLayout = () => {
    const {slugId} = useParams()
    const data = useLoaderData().data
    const [news, setNews] = useState(null)
    useEffect(()=>{
        const filter = data.find(news => news.id === slugId)
        setNews(filter)
    },[data, slugId])

    // console.log(news);

    if(!news){
        // console.log('he');
        return <Spinner/>
    }

  return (
    <MyContainer className={"my-10"}>
      <header>
        <WebDetails />
      </header>
      <section className="flex gap-5 justify-between">
        <main className="basis-9/12">
          <NewsDetailsCard news={news}/>
        </main>
        <aside className="basis-3/12">
          <RightSide />
        </aside>
      </section>
    </MyContainer>
  );
};

export default NewsLayout;
