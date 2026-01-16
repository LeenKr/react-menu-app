import React, {useState} from 'react';
import Logo from '../assets/pizzaLogo.jpg';
import {Link} from 'react-router-dom';
import ReorderIcon from '@mui/icons-material/Reorder';
import '../styles/Navbar.css'
import { Button } from '@mui/material';

function Navbar() {
  const[openLinks, setOpenLinks] = useState(false);

const toggleNavbar = () =>{
      setOpenLinks(!openLinks);
};

  return (
    <div className="navbar">
      <div className="leftSide" id={openLinks ? "open" : "close"}>
      <img src={Logo} />
      <div className="hiddenLinks">
      <Link to="/"> Home </Link>
     <Link to="/About"> about </Link>
     <Link to="/Menu"> Menu </Link>
     <Link to="/contact"> Contact </Link>
      </div>
      </div>
      <div className="rightSide">
     <Link to="/"> Home </Link>
     <Link to="/About">  about </Link>
     <Link to="/Menu"> menu </Link>
     <Link to="/contact"> Contact </Link>
     <Button onClick={toggleNavbar}>
     <ReorderIcon/>
     </Button>
  
      </div>
    </div>
  )
}

export default Navbar
