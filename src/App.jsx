import './App.css'
import Login from './pages/Login'
import SignUp from './pages/signUp'
import { Routes, Route, useLocation } from "react-router-dom"
import Navbar from './component/Navbar'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import ProtectedRoute from './context/ProtectedRoute'
import ResumeEditor from './pages/ResumeEditor'

function App() {
  const location = useLocation()
   const hideNavbar = location.pathname === "/login" || location.pathname === "/signup";

  return (
    <>
    {!hideNavbar && <Navbar/>}
      <Routes>
        <Route path='/signup' element={<SignUp />} />
        <Route path='/login' element={<Login />} />
        <Route path="/" element={<Home />} />
        <Route path='/dashboard' element={<ProtectedRoute><Dashboard/></ProtectedRoute>}/>
        <Route path='/resume/:id' element={<ProtectedRoute><ResumeEditor/></ProtectedRoute>}/>
      </Routes>
    </>
  )
}

export default App
