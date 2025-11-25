import LoadedPage from "@/routes/loader-page"
import { useAuth } from "@clerk/clerk-react"
import { Navigate } from "react-router-dom"


const ProtectRoutes = ({ children }: { children: React.ReactNode }) => {
    const { isLoaded, isSignedIn } = useAuth()
    if (!isLoaded) {
        return <LoadedPage />
    }
  
   if(!isSignedIn){
    return  <Navigate to={"/signin/*"} replace />
   }



    return children 
}

export default ProtectRoutes
 