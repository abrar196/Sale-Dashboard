import { Navigate,Outlet } from "react-router-dom";

export default function ProtectedRoute(){
    const signIn=localStorage.getItem("demo_signed_in")==="true";
    return signIn? <Outlet/>:<Navigate to="/login" replace/>
}