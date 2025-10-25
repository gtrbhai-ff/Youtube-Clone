import React from 'react'
import "./Sidebar.css"
import home from "../../assets/home.png"
import game_icon from "../../assets/game_icon.png"
import automobiles from "../../assets/automobiles.png"
import sports from "../../assets/sports.png"
import entertainment from "../../assets/entertainment.png"
import tech from "../../assets/tech.png"
import blogs from "../../assets/blogs.png"
import music from "../../assets/music.png"
import news from "../../assets/news.png"
import jack from "../../assets/jack.png"
import simon from "../../assets/simon.png"
import tom from "../../assets/tom.png"
import cameron from "../../assets/cameron.png"
import megan from "../../assets/megan.png"


const Sidebar = ({sidebar, category, setcategory}) => {
    return (
        <div className={`sidebar ${sidebar ? "" : "small-sidebar"}`}>

            <div className="shortcut-links">

                <div className={`side-links ${category===0 ? "active" : ""}`} onClick={()=>setcategory(0)}>
                    <img src={home} alt='gtr' /> <p>Home</p>
                </div>

                <div className={`side-links ${category===20 ? "active" : ""}`} onClick={()=>setcategory(20)}>
                    <img src={game_icon} alt='gtr' /> <p>Gaming</p>
                </div>

                <div className={`side-links ${category===2 ? "active" : ""}`} onClick={()=>setcategory(2)}>
                    <img src={automobiles} alt='gtr' /> <p>AutoMobiles</p>
                </div>

                <div className={`side-links ${category===17 ? "active" : ""}`} onClick={()=>setcategory(17)}>
                    <img src={sports} alt='gtr' /> <p>Sports</p>
                </div>

                <div className={`side-links ${category===24 ? "active" : ""}`} onClick={()=>setcategory(24)}>
                    <img src={entertainment} alt='gtr' /> <p>Entertainment</p>
                </div>

                <div className={`side-links ${category===28 ? "active" : ""}`} onClick={()=>setcategory(28)}>
                    <img src={tech} alt='gtr' /> <p>Technology</p>
                </div>

                <div className={`side-links ${category===10 ? "active" : ""}`} onClick={()=>setcategory(10)}>
                    <img src={music} alt='gtr' /> <p>Music</p>
                </div>

                <div className={`side-links ${category===22 ? "active" : ""}`} onClick={()=>setcategory(22)}>
                    <img src={blogs} alt='gtr' /> <p>Blogs</p>
                </div>

                <div className={`side-links ${category===25 ? "active" : ""}`} onClick={()=>setcategory(25)}>
                    <img src={news} alt='gtr' /> <p>News</p>
                </div>

                <hr />

            </div>

            <div className="subscribed-list">

                <h3>Subscribed</h3>

                <div className="side-links">
                    <img src={jack} alt='gtr' /> <p>PewDewPie</p>
                </div>

                <div className="side-links">
                    <img src={simon} alt='gtr' /> <p>Mr beast</p>
                </div>

                <div className="side-links">
                    <img src={tom} alt='gtr' /> <p>GTR Gaming</p>
                </div>

                <div className="side-links">
                    <img src={megan} alt='gtr' /> <p>5-Minutes Craft</p>
                </div>

                <div className="side-links">
                    <img src={cameron} alt='gtr' /> <p>Nas Daily</p>
                </div>

            </div>

        </div>
    )
}

export default Sidebar
