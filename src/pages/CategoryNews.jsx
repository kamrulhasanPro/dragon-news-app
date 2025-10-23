import React, { useEffect, useState } from "react";
import { useLoaderData, useNavigation, useParams } from "react-router";
import NewsCard from "../components/homeLayout/NewsCard";
import Spinner from "../components/Spinner";

const CategoryNews = () => {
  const { id } = useParams();
  const { data } = useLoaderData();
  const [categoryNews, setCategoryNews] = useState([]);
  // if(categoryNews.length === 0){
  //   return <Spinner/>
  // }

  useEffect(() => {
    if (id == "0") {
      setCategoryNews(data);
      return;
    } else if (id == "1") {
      const filterData = data.filter(
        (news) => news.others.is_today_pick == true
      );
      setCategoryNews(filterData);
      return;
    } else {
      const filterData = data.filter((news) => news.category_id == id);
      setCategoryNews(filterData);
    }
  }, [data, id]);
  // console.log(categoryNews);
  const navigation = useNavigation();
  const isNavigation = Boolean(navigation.location);

  return (
    <div>
      <p className="text-primary font-semibold text-xl mb-5">
        Total <span className="text-secondary">{categoryNews.length}</span> News
        Found
      </p>
      <div className="overflow-y-auto h-screen">
        {isNavigation ? (
          <Spinner />
        ) : categoryNews.length === 0 ? (
          <p className="text-2xl text-gray-400 text-center ">No News Found</p>
        ) : (
          categoryNews.map((news) => (
            <NewsCard key={news.id} news={news}></NewsCard>
          ))
        )}
      </div>
    </div>
  );
};

export default CategoryNews;
