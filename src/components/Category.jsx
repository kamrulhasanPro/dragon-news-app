import React, { use } from "react";
import { NavLink } from "react-router";
const dataPromise = fetch("/categories.json").then((res) => res.json());
const Category = () => {
  const categories = use(dataPromise);
  // console.log(categories);
  return (
    <div>
      
      <ul className="category-nav">
        {categories.map((category) => (
          <li
            key={category?.id}
          >
            <NavLink to={`/category/${category?.id}`} 
            className="text-left pl-[15%] py-4 rounded-sm hover:bg-base-200 hover:text-primary cursor-pointer text-accent font-semibold text-xl block transition-all mt-px">{category?.name}</NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Category;
