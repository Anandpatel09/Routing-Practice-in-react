import './App.css'
import About from './Component/About'
import Home from './Component/Home'
import Contact from './Component/Contact'
import {  Routes,Route, Outlet } from 'react-router-dom'
// import Outlet from './Component/Outlet'
import Footer from './Component/Footer'
import Layout from './Component/Layout'
function App() {
 

  return (
    <>

<Routes>

    <Route path="/" element={<Layout/>}>
         <Route index element={<Home/>}/>
         <Route path="about" element={<About/>}/>
        <Route path="contact" element={<Contact/>}/>
   </Route>

<Route path="/footer" element={<Footer/>}/>

</Routes> 

 
 

    </>
  )
}

export default App
