import React from "react";
import { NavLink } from "react-router-dom";
import { FaHome, FaProjectDiagram, FaChartLine, FaBolt } from "react-icons/fa";

export default function Sidebar(){
  return (
    <aside className="sidebar" role="navigation" aria-label="Main sidebar">
      <div className="brand">
        <div className="logo">RS</div>
        <div>
          <h1>Reactive Streams</h1>
          <div style={{fontSize:12, color:"var(--muted)"}}>Interactive Operator Lab</div>
        </div>
      </div>

      <nav className="nav" aria-label="Main navigation">
        <NavLink to="/" end className={({isActive})=> isActive ? "active" : ""}><FaHome /> Home</NavLink>
        <NavLink to="/operators" className={({isActive})=> isActive ? "active" : ""}><FaProjectDiagram /> Operators</NavLink>
        <NavLink to="/visualization" className={({isActive})=> isActive ? "active" : ""}><FaChartLine /> Visualization</NavLink>
        <a href="#live" style={{marginTop:8, color:"var(--muted)", fontSize:13}}><FaBolt /> Live Playground</a>
      </nav>

      <div className="meta">
        <div>Built: <strong>RxJS • React</strong></div>
        <div style={{marginTop:8}}>Student: <strong>Major Project</strong></div>
      </div>
    </aside>
  );
}
