import React from "react";
import { FaShareAlt, FaStar, FaEye, FaRegBookmark } from "react-icons/fa";
import { Link } from "react-router";

const NewsCard = ({ news }) => {
  const { title, details, rating, total_view, author, thumbnail_url, tags, id } =
    news;

  // Format the published date
  const date = new Date(author.published_date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  // Shorten the details
  const shortDetails =
    details.length > 180 ? details.slice(0, 180) + "..." : details;

  return (
    <div className="bg-white shadow-md rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300 mb-4">
      {/* Header */}
      <div className="flex justify-between items-center p-4 bg-base-300 mb-4">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h4 className="font-semibold text-gray-800 text-sm">
              {author.name}
            </h4>
            <p className="text-gray-500 text-xs">{date}</p>
          </div>
        </div>
        <button className="flex gap-3 text-gray-500 hover:text-gray-700">
          <FaRegBookmark size={18} />
          <FaShareAlt size={18} />
        </button>
      </div>

      {/* Title */}
      <h2 className="px-4 text-lg font-semibold text-gray-900 leading-snug hover:text-primary transition-colors">
        {title}
      </h2>

      {/* Thumbnail */}
      <div className="px-4 py-3">
        <img
          src={thumbnail_url}
          alt={title}
          className="rounded-xl  w-full h-64 object-cover"
        />
      </div>

      {/* Details */}
      <div className="px-4 text-sm text-gray-600">
        <p>
          <span className="font-medium text-gray-800">Tags:</span>{" "}
          {tags.join(", ")}
        </p>
        <p className="mt-2">{shortDetails}</p>
        <Link to={`/news-details/${id}`} className="text-[#D72050] font-medium mt-1 hover:underline inline-block">
          Read More
        </Link>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center mx-4 py-3 border-t border-gray-100 mt-3">
        <div className="flex items-center gap-1 text-[#FF8C00]">
          {Array.from({ length: 5 }).map((_, index) => (
            <FaStar
              key={index}
              className={
                index < rating.number ? "text-[#FF8C00]" : "text-gray-300"
              }
              size={14}
            />
          ))}
          <span className="text-gray-700 text-sm font-medium ml-1">
            {rating.number.toFixed(1)}
          </span>
        </div>

        <div className="flex items-center gap-1 text-gray-500">
          <FaEye size={14} />
          <span className="text-sm">{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
