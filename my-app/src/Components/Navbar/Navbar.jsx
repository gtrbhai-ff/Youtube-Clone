import React, { useState } from 'react'
import "./Navbar.css"
import menu_icon from "../../assets/menu.png"
import logo from "../../assets/logo(1).png"
import search_icon from "../../assets/search.png"
import upload_icon from "../../assets/upload.png"
import more_icon from "../../assets/more.png"
import notification_icon from "../../assets/notification.png"
import profile_icon from "../../assets/jack.png"
import { Link } from 'react-router-dom'


function Navbar({setsidebar}) {

  const [search, setsearch] =  useState("")

  function handleSearch(){
    console.log(search);
    setsearch("")
    
  }

  return (
    <nav className='flex-div'>

      <div className="nav-left flex-div">
        <img src={menu_icon} alt='gtr' className='menu-icon' onClick={()=>setsidebar(prev=>prev===false ? true : false)}/>
        <Link to={"/"}><img src={logo} alt='gtr' className='logo' /></Link>
      </div>

      <div className="nav-middle flex-div">
        <div className="search-box flex-div">
          <input type='text' placeholder='search...' value={search} onChange={(e)=>setsearch(e.target.value)} />
          <img src={search_icon} alt='gtr' onClick={handleSearch}/>
        </div>
      </div>

      <div className="nav-right flex-div">
        <img src={upload_icon} alt='gtr' />
        <img src={more_icon} alt='gtr' />
        <img src={notification_icon} alt='gtr' />
        <img src={profile_icon} alt='gtr' className='user-icon' />
      </div>

    </nav>
  )
}

export default Navbar
