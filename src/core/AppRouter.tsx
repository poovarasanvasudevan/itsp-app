import {createBrowserRouter, RouterProvider} from "react-router";
import LoginTwoColumn from "../app/login-split/page.tsx";
import {HomePage} from "../app/home/page.tsx";


const router = createBrowserRouter([
    { path:'', Component: LoginTwoColumn, },
    { path:"/base",Component: HomePage}
])

export const AppRouter = () => {
    return (
        <RouterProvider router={router} />
    )
}