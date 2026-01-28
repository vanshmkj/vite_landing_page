import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Layout from './Layout.jsx'
import Home from './components/home/Home.jsx'
import About from './components/About/About.jsx'
import ContactUs from "./components/ContactUs/ContactUs.jsx"
import User from './components/User/User.jsx'
import Github, { githubinfoLoader } from './components/Github/Github.jsx'

//------- way one to create react dom---------
// const router = createBrowserRouter([
//   {
//     path:'/',
//     element:<Layout/>,
//     children:[
//       {
//         path:"",
//         element:<Home/>,
//       },
//       {
//         path: "about",
//         element:<About/>,
//       },
//       {
//         path:"contactUs",
//         element:<ContactUs/>
//       }
//     ]
//   }

// ])

// -------second way to creat react dom ----------
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout/>} >
      <Route path='' element={<Home/>}/>
      <Route path='about' element={<About/>}/>
      <Route path='contactUs' element={<ContactUs/>}/>
      <Route path='user/:userid' element={<User/>} />
      <Route loader={githubinfoLoader} 
      path='Github' element={<Github/>} />
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
