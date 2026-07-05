  
  import {Routes, Route} from "react-router-dom";
   
  
  import Navbar from "./Components/Navbar";

  import Footer from "./Components/Footer";


  import Home from "./Pages/Home";
  import About from "./Pages/About";
  import Content from "./Pages/Content";
  import Projects from "./Pages/Projects";
 const App = () => {
   return (
     <>
      
     <Navbar />
      <Routes>
 
        <Route path="/" element={<Home />} /> 
        <Route path="/about" element={<About />} />
        <Route path="/content" element={<Content />} />
        <Route path="/projects" element={<Projects />} />

      </Routes>

     <Footer />
     </>
   )
 }
 
 export default App
 