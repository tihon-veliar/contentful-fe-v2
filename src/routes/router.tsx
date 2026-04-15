import { createBrowserRouter } from "react-router-dom";
import Layout from "@/layouts/Layout";
import NotFoundPage from "@/pages/NotFoundPage";
import { pageRouteMap } from "./pageRoutes";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <NotFoundPage />,
    children: [
      ...pageRouteMap.map(({ path, Element, index }) => {
        return {
          ...(() => (index ? { index } : { path }))(),
          element: <Element />,
          errorElement: <NotFoundPage />,
        };
      }),
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]);
