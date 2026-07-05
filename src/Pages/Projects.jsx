import React from 'react'

const Projects = () => {
  return (
    <section className='bg-black text-white min-h-screen flex justify-center items-center'>
      <div className="mx-auto relative px-30 py-8">
        <div className="project mx-auto">

          <h1 className="mt-20 text-4xl md:text-6xl text-center
            bg-gradient-to-r from-violet-400 via-green-200 to-red-200 text-transparent bg-clip-text">Projects</h1>

          <p className='text-2xl md:text-3xl mt-8 text-center'>
            <span className='bg-gradient-to-r from-green-200 via-red-200 to-violet-300 text-transparent bg-clip-text'>Full-stack project in full responsive react js</span>
          </p>
        </div>

        <div className="flex flex-col md:flex-row mt-15 gap-15 justify-center items-center">
          <div className="pbox border border-teal-100 w-80 px-5 py-5 rounded-2xl hover:scale-105 cursor-pointer">
            <div className="title">
              {/* title    */}
              <h1 className='text-2xl   bg-gradient-to-r from-yellow-100 via-green-100 to-violet-200 text-transparent bg-clip-text'>Amazon clone</h1>
              <p className='mt-4 text-gray-400'>this project its looking like a one small size of a amazon site in full responsive</p>
            </div>
            <div className=" mt-3 flex gap-8">
              <button className='btn  text-black text-2xl border border-red-100 px-2 py-2 rounded-3xl bg-blue-300 hover:text-amber-100 active:scale-90 cursor-pointer'>Github</button>
              <button className='btn text-2xl border border-red-100 px-2 py-2 rounded-3xl bg-transparent hover:bg-blue-300 hover:text-black active:scale-90 cursor-pointer'>Linkdin</button>
            </div>
          </div>



          <div className="pbox border border-teal-100 w-80 px-5 py-5 rounded-2xl hover:scale-105 cursor-pointer">
            <div className="title">
              {/* title    */}
              <h1 className='text-2xl   bg-gradient-to-r from-yellow-100 via-green-100 to-violet-200 text-transparent bg-clip-text'>Twitter clone</h1>
              <p className='mt-4 text-gray-400'>This Twitter clone to use an a full responsive to a user</p>
            </div>
            <div className="mt-3 flex gap-8">
              <button className='btn  text-black text-2xl border border-red-100 px-2 py-2 rounded-3xl bg-blue-300 hover:text-amber-100 active:scale-90 cursor-pointer '>Github</button>
              <button className='btn text-2xl border border-red-100 px-2 py-2 rounded-3xl bg-transparent hover:bg-blue-300 hover:text-black active:scale-90 cursor-pointer'>Linkdin</button>
            </div>
          </div>
        </div>


      </div>
    </section>
  )
}

export default Projects
