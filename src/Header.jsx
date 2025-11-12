import React from 'react'
import { Link,useNavigate } from 'react-router-dom'
import './App.css'
function Header() {
    
  return (
    <header className="app-header">
        
    <div  style={{fontStyle:'italic'} }className='app-title'>INTOOO..</div>
        <nav className="header-nav">
        <Link to='/'>Home</Link>
        <Link to='/login'>Login</Link>
        <Link to='/signup'>Signup</Link>
        </nav>
   
    </header>
  )
}

export default Header