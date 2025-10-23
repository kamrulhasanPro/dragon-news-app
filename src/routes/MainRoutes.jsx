import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import NewsLayout from "../layouts/NewsLayout";
import AuthLayout from "../layouts/AuthLayout";
import axios from "axios";
import Home from "../pages/Home";
import CategoryNews from "../pages/CategoryNews";
import Login from "../pages/Login";
import Register from "../pages/Register";
import PrivateRoutes from "./PrivateRoutes";
import Spinner from "../components/Spinner";

// export const dataloader = async () => {
//   const [res1, res2] = await Promise.all([
//     axios.get("/categories.json"),
//     axios.get("/news.json"),
//   ]);

//   return { categoryData: res1.data, newsData: res2.data };
// };

export const MainRoutes = createBrowserRouter([
  {
    path: "/",
    Component: HomeLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/category/:id",
        Component: CategoryNews,
        loader: () => axios.get('/news.json'),
        hydrateFallbackElement: <Spinner/>
      },
    ],
  },
  {
    path: "/news-details/:slugId",
    element: (
      <PrivateRoutes>
        <NewsLayout/>
      </PrivateRoutes>
    ),
    loader: () => axios.get('/news.json'),
    hydrateFallbackElement: <Spinner/>
  },
  {
    path: "/",
    Component: AuthLayout,
    children:[
      {
        path: '/login',
        Component: Login
      },
      {
        path: '/register',
        Component: Register
      }
    ]
  },
]);
