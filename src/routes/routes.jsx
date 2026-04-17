import AddPage from "../pages/AddPage"
import UserPage from "../components/UserPage"
import ChayPage from "../components/ChayPage"
import PosudaPage from "../components/PosudaPage"

export const routesList = [
    {
        path: "/",
        children: [
            {index: true, element: <div>Домашняя страница</div>}
        ]
    },
    {
          path: "/users",
        children: [
            {index: true, element: <UserPage />} 
        ]
    },
       {
          path: "/chay",
        children: [
            {index: true, element: <ChayPage />} 
        ]
    },
       {
          path: "/posuda",
        children: [
            {index: true, element: <PosudaPage />} 
        ]
    },
]