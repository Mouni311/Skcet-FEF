import React from 'react'
import { Link } from 'react-router-dom'
function Header2() {
  return (
    <div>
        <div>Brand name..</div>
        <div>
            <Link to='/Home2'>Home</Link>
            <Link to ='/Product'>Products</Link>
        </div>
    </div>
  )
}

export default Header2