import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Auth from './pages/Auth/Auth'
import SignIn from './pages/SignIn/SignIn'
import SignUp from './pages/SignUp/SignUp'
import Root from './pages/Root/Root'
import ListProducts from './pages/ListProducts/ListProducts'
import axios from 'axios'
import AddItem from './pages/AddItem/AddItem'
import EditItem from './pages/EditItem/EditItem'
import ShowItem from './pages/ShowItem/ShowItem'

const routes = createBrowserRouter([
  {
    path: "/",
    element: <Auth />,
    children: [
      {
        path: "",
        element: <SignIn />
      },
      {
        path: "signup",
        element: <SignUp />
      }
    ]
  },
  {
    path: '/dashboard',
    element: <Root />,
    children: [
      {
        path: "products",
        element: <ListProducts />,
        loader: async () => {
          let response = await fetch("https://dashboard-i552.onrender.com/api/items", {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`
            }
          })
          if (response.ok) {
            return await response.json()
          }
          throw new Response("Item not found", {
            status: 404
          })
        }
      },
      {
        path: "add-item",
        element: <AddItem />,
      },
      {
        path: "edit-item/:id",
        element: <EditItem />,
      },
      {
        path: "show-item/:id",
        element: <ShowItem defaultImage="/assets/imgs/deafultImageItem.png" />,
      },
      {
        path: "favorites",
        element: <ListProducts />,
      },
      {
        path: "order-list",
        element: <ListProducts />,
      },
    ]
  }
])


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={routes} />
  </StrictMode>,
)
