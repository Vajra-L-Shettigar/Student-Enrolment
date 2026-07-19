import React from 'react'
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <>
        <div className="nav">
            <div className="left">
                <h2>Student Portal</h2>
            </div>
            <div className="right">
                <Link to ={"/"} className = "nav-link"><h2>Home</h2></Link>
                <Link to ={"/addstudent"} className = "nav-link"><h2>Add</h2></Link>
                <Link to ={"/viewstudent"} className = "nav-link"><h2>View</h2></Link>
            </div>
        </div>
    </>
  )
}

export default Navbar