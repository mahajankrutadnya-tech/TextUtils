// import React from 'react'
import React from 'react'
import PropTypes from 'prop-types'
//import { Link } from 'react-router-dom';

export default function Navbar(props) {

   const btnClass ={
      blue:"btn-primary",
      green:"btn-success",
      red:"btn-danger",
      yellow:"btn-warning"
    };
  return (
    <nav className={`navbar navbar-expand-lg navbar-${props.mode}`} style={{backgroundColor:props.mode ==="dark" ?{
      blue:"#263f60",
      green:"#294b3b",
      red:"#59343a",
      yellow:"#554a2b"
    }[props.themeColor]:
    {
      blue:"#cfe2ff",
      green:"#d1e7dd",
      red:"#f8d7da",
      yellow:"#fff3cd"
    }[props.themeColor]}}>
      <div className="container-fluid">

        <a className="navbar-brand" href="#">
          {props.title}
        </a>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="/">
                Home
              </a>
            </li>

            {/* <li className="nav-item">
              <a className="nav-link" href="/about">
                {props.about} 
              </a>
            </li> */}

          </ul>

          {/* <form className="d-flex" role="search">
            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
            <button className="btn btn-outline-success" type="submit">
              Search
            </button>
          </form> */}
         <div className={`form-check form-switch text-${props.mode === "light" ? "dark" : "light"}`}>
           <input
             className="form-check-input"
             onClick={props.toggleMode}
             type="checkbox"
             role="switch"
             id="flexSwitchCheckDefault"
             />
            <label className="form-check-label" htmlFor="flexSwitchCheckDefault my-3">
                 Enable Dark Mode
             </label>
          </div>

          <div className="d-flex align-items-center gap-2 mx-3">

            <button onClick={()=>props.setThemeColor("blue")}
            className={`btn btn-primary rounded-circle p-2 ${props.themeColor === "blue"?`border border-${props.mode === "dark"?"light":"dark"} border-3` :"border border-0"}`}></button>

            <button onClick={()=>props.setThemeColor("green")}
            className={`btn btn-success rounded-circle p-2 ${props.themeColor === "green"?`border border-${props.mode === "dark"?"light":"dark"} border-3`  :"border border-0"}`}></button>

            <button onClick={()=>props.setThemeColor("red")}
            className={`btn btn-danger rounded-circle p-2 ${props.themeColor === "red"?`border border-${props.mode === "dark"?"light":"dark"} border-3`  :"border border-0"}`}></button>

            <button onClick={()=>props.setThemeColor("yellow")}
            className={`btn btn-warning rounded-circle p-2 ${props.themeColor === "yellow"?`border border-${props.mode === "dark"?"light":"dark"} border-3`  :"border border-0"}`}></button>

          </div>

        </div>
      </div>
    </nav>
  )
}

Navbar.propTypes = {
  title: PropTypes.string,
  about: PropTypes.string,
  mode: PropTypes.string
}

Navbar.defaultProps = {
  title: "default title",
  about: "default about",
  mode: "dark"
}