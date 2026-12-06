import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import AdminLogin from "./pages/AdminLogin"
import ProtectedRoute from "./components/ProtectedRoute"
import AdminDashboard from "./pages/AdminDashboard"




function App() {
  return(
   <Routes>
    <Route path="/" element={<Home />}/>
    <Route path="/admin/login" element={<AdminLogin />} />
    <Route path="/admin" element={<ProtectedRoute> <AdminDashboard /> </ProtectedRoute>} />
   </Routes>
    
  )
}

export default App
