import { Link, NavLink } from "react-router-dom"

function Header() {
  return (
    <div style={{
         display: 'flex', justifyContent: 'space-evenly', padding: '10px', background: '#f0f0f0' 
         }}>
      <h2><NavLink to="/home" 
         style={({ isActive }) => ({
            textDecoration: "none",
            color: isActive ? "red" : "black", // red when active
          })}>
            Home
        </NavLink></h2>
      <h2><NavLink to="/About" style={({ isActive }) => ({
            textDecoration: "none",
            color: isActive ? "red" : "black", // red when active
          })}>
            About</NavLink></h2>
      <h2><NavLink to="/contacts" style={({ isActive }) => ({
            textDecoration: "none",
            color: isActive ? "red" : "black", // red when active
          })}>
            Contacts</NavLink></h2>
    </div>
  )
}

export default Header