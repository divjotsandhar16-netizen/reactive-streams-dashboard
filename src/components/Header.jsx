import React from "react";
import { motion } from "framer-motion";
import { FaSun, FaMoon, FaGithub } from "react-icons/fa";

export default function Header(){
  return (
    <header className="header">
      <div style={{display:"flex",flexDirection:"column"}}>
        <div style={{fontSize:18, fontWeight:700, color:"#bfeef7"}}>Reactive Streams Dashboard</div>
        <div style={{fontSize:13, color:"var(--muted)", marginTop:4}}>Interactive visualization of operators — professional demo</div>
      </div>

      <div className="controls" style={{display:"flex",alignItems:"center",gap:12}}>
        <div className="search" aria-hidden>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M21 21l-4.35-4.35" stroke="#bfeef7" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><circle cx="11" cy="11" r="6" stroke="#bfeef7" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <input style={{background:"transparent", border:"none", outline:"none", color:"#cdebf3", fontSize:13}} placeholder="Search operator..." />
        </div>

        <motion.button whileHover={{ scale:1.05 }} style={{background:"linear-gradient(90deg,var(--accent1),var(--accent2))", border:"none", padding:"8px 12px", borderRadius:10, color:"#021022", fontWeight:700}}>
          <FaGithub style={{marginRight:8}}/>View Code
        </motion.button>
      </div>
    </header>
  );
}
