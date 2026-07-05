import React, { useState } from 'react'
import { MdOutlineMailOutline } from "react-icons/md";
import { TbLockPassword } from "react-icons/tb";
import { LuUser } from "react-icons/lu";
const Content = () => {
  const [Action, setAction] = useState("Sig in")
  return (
    <section className='bg-black text-amber-50 flex h-screen'>
      <div className=' relative mx-auto mt-10'>
               <h1 className='text-center text-4xl   bg-gradient-to-r from-red-200 via-violet-300 to-green-200 text-transparent bg-clip-text'>Content</h1>
 
      <div className=' items-center mx-auto'>
 
         <div className="bor border px-5 py-5 rounded-3xl mt-15 hover:scale-105">

          <form className='flex gap-10 flex-col'>
            <h1 className='text-center text-4xl   bg-gradient-to-r from-red-200 via-violet-300 to-green-200 text-transparent bg-clip-text '>Content Me</h1>
            <h2 className='text-center text-3xl   bg-gradient-to-r from-red-200 via-violet-300 to-green-200 text-transparent bg-clip-text '>{Action}</h2>

            {Action === "Log in" ? <div></div>:<div className='sh flex relative justify-center items-center text-3xl border border-pink-100 px-2 py-2 rounded-3xl gap-4'><LuUser />
              <input type="user" placeholder='Username' required className='outline-none text-amber-50 cursor-pointer'/>
            </div>}
             
            <div className='sh flex relative justify-center items-center text-3xl border border-pink-100 px-2 py-2 rounded-3xl gap-4'><MdOutlineMailOutline />
              <input type="email" placeholder='Email' required className='outline-none text-amber-50 cursor-pointer'/>
            </div>
            <div className='sh flex relative justify-center items-center text-3xl border border-pink-100 px-2 py-2 rounded-3xl gap-4'><TbLockPassword />
              <input type="pass" placeholder='Password' required className='outline-none text-amber-50 cursor-pointer' />
            </div>

             {Action === "Sig in" ? <div></div>: <div className='text-2xl'>last Password forgot ? Click Here</div> }
            <div className="button flex justify-center items-center gap-10 text-2xl"> 
            <button className={Action === "Sig in" ? "submite gray border border-rose-100 rounded-2xl px-2 py-2 cursor-pointer" : "submite"} onClick={()=>{setAction("Sig in")}}>Sig in</button>
            <button className={Action === "Log in" ? "submite gray border border-rose-100 rounded-2xl px-2 py-2 cursor-pointer" : "submite"} onClick={()=>{setAction("Log in")}}>Log in</button>
            </div> 
          </form>
        </div>
      </div>
      </div>
    </section>
  )
}

export default Content
