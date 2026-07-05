 
  import  Profiler  from "./img.jpg.jpeg"
  
   
 
const Home = () => {
  return (
  
    <section className= "bg-black gap-4 min-h-screen text-amber-50 relative ">
        <div className=" name relative top-20 z-10 max-w-6xl w-full px-6">
          <div className=" relative  text-3xl md:text-4xl">
          <h1 className="bg-gradient-to-r from-red-400 via-violet-400 to-green-300 text-transparent bg-clip-text">Hi, I'M Abbas Sharif</h1>
         </div>
 
        <div className="role text-2xl md:text-3xl">
          <p className="mt-4 bg-gradient-to-r from-red-400 via-violet-400 to-green-300 text-transparent bg-clip-text">
            Full Stack Web Developer
            |<span className="text-blue-300"> React Js </span>
            |<span className="text-amber-100"> Node Js </span>
            |<span className="text-emerald-200"> Express Js </span>
            |<span className="text-pink-200"> MongoDB </span>
          </p>
         
</div>
        {/* introduction */}

        <div className="text">
          <p className="mt-4 text-gray-300 md:text-lg text-2xl text-justify">
            I am a passionate Full Stack Web Developer who enjoys building
            modern, responsive,  <br /> and user-friendly web applications. I work with
            <span className="text-amber-100"> React </span> , <span className="text-blue-300">Next.js </span> , <span className="text-emerald-200">Node.js </span> ,  <span className="text-fuchsia-300"> FastAPI,</span>    <br />and  <span className="text-green-300">Mongodb </span>  to create efficient and
            scalable solutions. I enjoy    learning   <br />new technologies and solving
            real-world problems through clean, maintainable code.
          </p>
        </div>

        {/* button */}

        <div className=" flex gap-8 mt-4 ">
          <button className="btns text-2xl  px-2 py-2   bg-gradient-to-r from-blue-300 via-violet-300 to-green-200 text-transparent bg-clip-text rounded-3xl cursor-pointer active:scale-90 hover:text-amber-50 hover:scale-105">View Projects</button>
          <button className="btns text-2xl  px-2 py-2   bg-gradient-to-r from-blue-300 via-red-300 to-green-200 text-transparent bg-clip-text cursor-pointer active:scale-90 rounded-3xl hover:text-amber-50 hover:scale-105">Download Resume</button>
        </div>
 
      </div>
       <div className="flex"> 
       <div className=" relative mt-30 px-20 rounded-full ">
        <img src={Profiler} className="w-100 h-100 rounded-full hover:scale-105 flex md:w-[420px] md:h-[420px] lg:w-[450px] lg:h-[450px]" />
       </div>
       </div>
 
    </section>
    
    
  );
};

export default Home;
