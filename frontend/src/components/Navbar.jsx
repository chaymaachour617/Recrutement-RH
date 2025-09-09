import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Navbar() {
  const user = localStorage.getItem("user");
  const navigate = useNavigate();
  const handleLogout = () =>{
    localStorage.removeItem("user");
    navigate("/login")
    }
  return (
    <div>
       <nav className="navbar navbar-expand-lg bg-white navbar-light shadow sticky-top p-0">
      <a href="index.html" className="navbar-brand d-flex align-items-center text-center py-0 px-4 px-lg-5">
        <h1 className="m-0 text-primary">JobEntry</h1>
      </a>
      <button type="button" className="navbar-toggler me-4" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
        <span className="navbar-toggler-icon" />
      </button>
      <div className="collapse navbar-collapse" id="navbarCollapse">
        <div className="navbar-nav ms-auto p-4 p-lg-0">
          <Link to="/" className="nav-item nav-link active">Home</Link>
          {/* <Link to="/about" className="nav-item nav-link">About</Link> */}
                <Link to="/joblist" className="nav-item nav-link">Jobs</Link>
                   <Link to="/category" className="nav-item nav-link">category</Link>
    
       {/*    <Link to="/contact" className="nav-item nav-link">Contact</Link> */}
          {user && (
          <>
          
            <Link to="/interviewList" className="nav-item nav-link ">liste des entretiens</Link>
          <Link to="/candidatureList" className="nav-item nav-link">our postulation</Link>
                <Link to="/myaccount" className="nav-item nav-link">my account</Link>
          </>
    
          )}
        </div>
        {user ? ( <Link  to = "/login" className="btn btn-primary rounded-0 py-4 px-lg-5 d-none d-lg-block" onClick={handleLogout}>logout<i className="fa fa-arrow-right ms-3" /></Link>
        ): (<Link  to = "/login" className="btn btn-primary rounded-0 py-4 px-lg-5 d-none d-lg-block">login<i className="fa fa-arrow-right ms-3" /></Link>)}
        
        

      </div>
    </nav>
    </div>
  )
}

export default Navbar
