import "./Navbar.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Link } from "react-router-dom";
export default function Navbar(){
    return(
        <div className="navbar">
    
            <div><Link to="/">Student</Link></div>
            <div><Link to="/about">About</Link></div>
            <div><Link to="/contact">Contact</Link></div>
            </div>
        
    );
}