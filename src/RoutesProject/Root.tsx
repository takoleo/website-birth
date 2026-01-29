import {createBrowserRouter, Navigate} from "react-router-dom";
import App from "@/App.tsx";
import ErrorPage from "@/error-page.tsx";
import PrivateLayout from "@/Layouts/PrivateLayout.tsx";
import Declarations from "@/pages/declarations/Declarations.tsx";
import Home from "@/pages/Home.tsx";
import Request from "@/pages/Request.tsx";
import DeclarationEdit from "@/pages/declarations/DeclarationEdit.tsx";
import RequestEdit from "@/pages/RequestEdit";
import PublicLayout from "@/Layouts/PublicLayout.tsx";
import Login from "@/pages/Acount/Login.tsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        errorElement: <ErrorPage />,
        children: [
                    {
                        path: "/",
                        element: <PublicLayout />,
                        children:
                            [
                                {
                                    index: true,
                                    element: <Navigate to={"/connection"} />,
                                },
                                {
                                    path: "/connection",
                                    element: <Login />,
                                }
                            ],
                    },

                    {
                        path: "private",
                        element: <PrivateLayout />,
                            children:
                                [
                                    {
                                        index: true,
                                        element: <Navigate to={"/private/declaration"} />,
                                    },

                                    {
                                        path: "declaration",
                                        element: <Declarations />,
                                    },
                                    {
                                        path: "declaration/new",
                                        element: <DeclarationEdit />,
                                    },
                                    {
                                        path: "request",
                                        element: <Request />,
                                    },
                                    {
                                        path: "request/new",
                                        element: <RequestEdit />,
                                    }



                                ],
                    },
                 ],
    },
]);

export {router}
