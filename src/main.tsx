import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Auth from './pages/Auth/Auth'
import SignIn from './pages/SignIn/SignIn'
import SignUp from './pages/SignUp/SignUp'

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
  // {
  //   path: '/dashboard',
  //   element: <Root />,
  //   children: [
  //     {
  //       path: "",
  //       element: <ListLocations />,
  //       children: [

  //       ]
  //     }
  //   ]
  // }
])


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={routes} />
  </StrictMode>,
)
