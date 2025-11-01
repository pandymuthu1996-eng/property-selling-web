import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import './index.css'
import App from './App.jsx'
import Aboutus from './pages/About-us/About-us.jsx';
import Apply from "./pages/Apply/Apply.jsx";
import Projects from './pages/Projects/Projects.jsx';
import Service from './pages/Service/Service.jsx';
import Home from "./pages/home/Home.jsx";
import Properties from './pages/Apply/Properties.jsx';
import Signin from './pages/sign-in/sign-up/Signin.jsx';
import Signup from './pages/sign-in/sign-up/Signup.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,

      children: [
      { path: "/", element: <Home /> },
      { path: "About-us", element: <Aboutus /> },
      { path: "Apply", element: <Apply /> },
      { path: "Projects", element: <Projects /> },
      { path: "Service", element: <Service /> },
       { path: "/Properties/:id", element: <Properties/> },
    ],
  },
  // {
  //     path: "/Properties/:id",
  //     element: <Properties/>
  // },

  {path: "/Signin", element: <Signin/>},
  {path: "/Signup", element: <Signup/>}
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
