import { BrowserRouter, Route, Routes } from "react-router-dom"
import "./App.css"
import Navbar from "./components/navbar/Navbar"
import Home from "./components/navbar/home/Home"
import Academics from "./components/Academics/Academics"
import Blog from "./components/Blog/Blog"
import Admission from "./components/Admission/Admission"
import Contact from "./components/Contact/Contact"

function App() {
 

  return (
    <>

<BrowserRouter>

<Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/academics" element={<Academics/>}/>
  <Route path="/blog" element={<Blog/>}/>
  <Route path="/admission" element={<Admission/>}/>
  <Route path="/contact" element={<Contact/>}/>
</Routes>

</BrowserRouter>
    </>
     
  )
}

export default App
