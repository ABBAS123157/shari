import React from "react";

const About = () => {
  return (
    <section className="bg-black   text-white flex justify-center items-center  ">
      <div className="container mx-auto px-30 py-8 relative">
        <div className="head mt-5">
          <h1 className=" text-4xl md:text-5xl backdrop-blur-lg bg-gradient-to-r from-green-200 via-red-300 to-violet-400 text-transparent bg-clip-text">About Me </h1>

          <p className="mt-5 text-lg md:text-xl">
            <span className="text-gray-400">
              I am a Full Stack Web Developer with a strong interest in creating
              responsive and high-performance web applications. I enjoy working
              on both frontend and backend development, transforming ideas into
              practical digital solutions. I continuously improve my skills by
              learning new technologies and building personal projects that
              strengthen my development experience.
            </span>
          </p>
        </div>

        {/* skills */}

                  <h1 className="text-4xl md:text-5xl bg-gradient-to-r from-red-300 via-green-500 to-violet-600 text-transparent bg-clip-text mt-10">Skills</h1>

        <div className="skill mt-20 flex flex-col md:flex-row gap-10 justify-center items-center">
           <div className="box border border-gray-600  p-5  rounded-lg shadow-lg hover:shadow-xl transition duration-300 ease-in-out text-center hover:scale-105">
            <div className="heads text-center">
              <h1 className="text-2xl md:text-3xl text-center">Frontend</h1>
              <p className="flex  flex-wrap gap-6 mt-5 text-center">
                <span className="border border-pink-200 p-2 rounded-xl shadow-xl  hover:shadow-xl transition duration-300 ease-in-out hover:bg-gray-600 hover:scale-90 cursor-pointer">HTML</span>
                <span className="border border-pink-200 p-2 rounded-xl shadow-xl  hover:shadow-xl transition duration-300 ease-in-out hover:bg-gray-600 hover:scale-90 cursor-pointer">CSS</span>
                <span className="border border-pink-200 p-2 rounded-xl shadow-xl  hover:shadow-xl transition duration-300 ease-in-out hover:bg-gray-600 hover:scale-90 cursor-pointer">JavaScript</span>
                <span className="border border-pink-200 p-2 rounded-xl shadow-xl  hover:shadow-xl transition duration-300 ease-in-out hover:bg-gray-600 hover:scale-90 mt-2 cursor-pointer">React</span>
                <span className="border border-pink-200 p-2 rounded-xl shadow-xl  hover:shadow-xl transition duration-300 ease-in-out hover:bg-gray-600 hover:scale-90 mt-2 cursor-pointer">Bootstrap</span>
                <span className="border border-pink-200 p-2 rounded-xl shadow-xl  hover:shadow-xl transition duration-300 ease-in-out hover:bg-gray-600 hover:scale-90 mt-2 cursor-pointer">Tailwind css</span>
              </p>
            </div>
          </div>
         



  
          <div className="box border border-gray-600 p-5 rounded-lg shadow-lg hover:shadow-xl transition duration-300 ease-in-out hover:scale-105">
            <div className="heads">
              <h1 className="text-2xl md:text-3xl text-center">Backend</h1>
              <p className="flex flex-wrap gap-6 mt-5">
                <span  className="border border-pink-200 p-2 rounded-xl shadow-xl  hover:shadow-xl transition duration-300 ease-in-out  hover:bg-gray-600 hover:scale-90 cursor-pointer">Node.js</span>
                <span  className="border border-pink-200 p-2 rounded-xl shadow-xl  hover:shadow-xl transition duration-300 ease-in-out  hover:bg-gray-600 hover:scale-90 cursor-pointer">Express.js</span>
                <span  className="border border-pink-200 p-2 rounded-xl shadow-xl  hover:shadow-xl transition duration-300 ease-in-out  hover:bg-gray-600 hover:scale-90 cursor-pointer">Fast API</span>
                <span  className="border border-pink-200 p-2 rounded-xl shadow-xl  hover:shadow-xl transition duration-300 ease-in-out  hover:bg-gray-600 hover:scale-90 mt-2 cursor-pointer">REST API</span>
                <span  className="border border-pink-200 p-2 rounded-xl shadow-xl  hover:shadow-xl transition duration-300 ease-in-out  hover:bg-gray-600 hover:scale-90 mt-2 cursor-pointer">MongoDB</span>
              </p>
            </div>
          </div>
        


          
          <div className="box border border-gray-600 p-5 rounded-lg shadow-lg hover:shadow-xl transition duration-300 ease-in-out hover:scale-105">
            <div className="heads">
              <h1 className="text-2xl md:text-3xl text-center">Tools</h1>
              <p className="flex flex-wrap gap-6 mt-5">
                <span  className="border border-pink-200 p-2 rounded-xl shadow-xl  hover:shadow-xl transition duration-300 ease-in-out  hover:bg-gray-600 hover:scale-90 cursor-pointer">Git</span>
                <span  className="border border-pink-200 p-2 rounded-xl shadow-xl  hover:shadow-xl transition duration-300 ease-in-out  hover:bg-gray-600 hover:scale-90 cursor-pointer">GitHub</span>
                <span  className="border border-pink-200 p-2 rounded-xl shadow-xl  hover:shadow-xl transition duration-300 ease-in-out  hover:bg-gray-600 hover:scale-90 mt-2 cursor-pointer">VS Code</span>
                <span  className="border border-pink-200 p-2 rounded-xl shadow-xl  hover:shadow-xl transition duration-300 ease-in-out  hover:bg-gray-600 hover:scale-90 mt-2 cursor-pointer">Figma</span>
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
