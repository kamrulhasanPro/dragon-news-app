import React from "react";
import { BiLeftArrow } from "react-icons/bi";
import { FaArrowLeft, FaLeftRight } from "react-icons/fa6";
import { Link } from "react-router";
// import { useLocation } from 'react-router';

const NewsDetailsCard = ({ news }) => {
  // const news = useLocation().state || {}
  const { title, details, thumbnail_url, category_id } = news;
  // console.log(location)
  return (
    <div>
      <p className="text-primary font-semibold text-xl mb-5">Dragon News</p>

      <div className="p-7 rounded-md border-1 border-base-200 space-y-5">
        <img
          className="h-[400px] w-full object-center rounded-md object-cover"
          src={thumbnail_url}
          alt=""
        />
        <div className="space-y-2">
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="">{details}</p>
        </div>
        <Link to={`/category/${category_id}`} className="btn btn-secondary">
          <FaArrowLeft />
          All news in this category
        </Link>
      </div>
    </div>
  );
};

export default NewsDetailsCard;
