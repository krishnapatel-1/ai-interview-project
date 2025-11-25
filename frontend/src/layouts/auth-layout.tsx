import { Outlet } from "react-router-dom";


const AuthenticationLayout=() => {
  return (
    <div className="w-screen h-screen overflow-hiddeb flex items-center  justify-center relative ">
      {/* handle to store user data */}

      <img src="/assets/img/bg.png" className="absolute w-full opacity-20" alt="" />
      
       <Outlet/>
 

    </div>
    )
};


export default AuthenticationLayout;
