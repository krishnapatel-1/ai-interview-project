import { Outlet } from "react-router-dom"
import Footer from "../components/Footer"
import Header from "../components/Header"
import { Container } from "lucide-react"



const MainLayout= () => {
  return (
    <div className="flex flex-col h-screen">
      {/* handle to store user data */}

      <Header/>
      
     <Container className="flex-grow">
      <main className="flex-grow">
        <Outlet/>
      </main>
     </Container>

      <Footer />

    </div>)}
export default MainLayout 