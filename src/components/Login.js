import Header from "./Header"
import { useState } from "react"
const Login=()=>{
    const [haveAccount,setHaveAccount]=useState(true)
    return (
        <div>
           <Header/>

           <div className="absolute  ">
           <img  className="w-screen h-screen object-cover"src="https://assets.nflxext.com/ffe/siteui/vlv3/7ea4545e-42d3-4ebf-82fd-0e1984dc6375/web/IN-en-20260316-TRIFECTA-perspective_789c5633-3949-4708-8e6c-8ddfd22ed696_large.jpg"/>
           </div>
           
           <div >
           <form className="   bg-black/80 absolute  w-96 h-2/3 mx-auto py-10 px-14 my-36 right-0  left-0" >
             <h1 className="text-white text-2xl font-semibold  my-2">{haveAccount?"Sign In":"Sign Up"}</h1>

              {!haveAccount&&(<div className="text-white">
               <input type="text" placeholder="Full name" className="w-64 px-4 py-2  my-2 bg-zinc-700 "/>
               <input type="text" placeholder="Username" className="w-64 px-4 py-2  my-2 bg-zinc-700 "/>
            </div>)}
         
            <input type="text" placeholder="Enter Email" className="w-64 px-4 py-2  my-2 bg-zinc-700  text-white "/>
            <input type="text" placeholder="Password" className=" w-64 px-4 py-2  my-2 bg-zinc-700 text-white"/>
            
           

            <button className=" w-64 px-10 py-2  my-2 bg-red-800 text-white">Submit</button>
             
              

            <div className="w-64  flex flex-row justify-between ">
                <span className="text-xs font-thin text-gray-400">Remember me</span>
                <span className="text-xs font-thin  text-gray-400">Need help</span>

            </div>
            <div>
                <div className="text-white">New to Netflix</div>
                <div className="text-white cursor-pointer "onClick={()=>{haveAccount?setHaveAccount(false):setHaveAccount(true)}}>{haveAccount?"Sign Up":"Sign In"}</div>
            </div>
           
           </form>
           </div>
        </div>
    )
}
export default Login