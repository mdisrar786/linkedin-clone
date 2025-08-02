import { Routes,Route } from "react-router-dom"
import SignUp from "./pages/SignUp"
import Login from "./pages/Login"
import Home from "./pages/Home"
import DashBoard from "./pages/DashBoard"


const App = () => {
  return (
    <>
    <Routes>
      <Route path="/" element={<Home />} />
         <Route path="/login" element={<Login/>} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/dashboard" element={<DashBoard/>} />
      
    </Routes>
    </>
  )
}

export default App
