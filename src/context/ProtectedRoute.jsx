import { useContext } from "react";
import { AuthContext } from "./AuthContext";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({children})=>{
   const { user, loading } = useContext(AuthContext);

if (loading) return <p>Checking auth...</p>; // wait before redirect
if (!user) return <Navigate to="/login" />; // redirect if not logged in
    return children;
}

export default ProtectedRoute;