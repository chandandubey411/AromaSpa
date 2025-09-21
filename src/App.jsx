import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Offers from './components/Offers'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const router = createBrowserRouter([
    {
      path:"/",
      element:
      <div>
        <Navbar/>
        <Home/>
        <About/>
        <Services/>
        <Gallery/>
        <Offers/>
        <Contact/>
        <Footer/>
      </div>
    },
    {
      path:"/about",
      element:
      <div>
        <Navbar/>
        <About/>
        <Footer/>        
      </div>
    },
    {
      path:"/services",
      element:
      <div>
        <Navbar/>
        <Services/>
        <Footer/>
      </div>
    },
    {
      path:"/gallery",
      element:
      <div>
        <Navbar/>
        <Gallery/>
        <Footer/>
      </div>
    },
    {
      path:"/offers",
      element:
      <div>
        <Navbar/>
        <Offers/>
        <Footer/>     
      </div>
    },
    {
      path:"/contact",
      element:
      <div>
        <Navbar/>
        <Contact/>
        <Footer/>
      </div>
    },
  ])
  
  return (
    <div>
      <RouterProvider router={router}/>
    </div>    
  )
}

export default App
