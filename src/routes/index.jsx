import MainLayout from "../components/MainLayout";
import { routesList } from "./routes"

export const routes = [{
    path: "/",
    element: <MainLayout />,
    children:[...routesList, {path: '*', element: <div>Error 404</div> }
    ]

}]