import React, { useEffect, useState } from 'react'
import "./Recomended.css"
import tumbnail1 from "../../assets/thumbnail1.png"
import tumbnail2 from "../../assets/thumbnail2.png"
import tumbnail3 from "../../assets/thumbnail3.png"
import tumbnail4 from "../../assets/thumbnail4.png"
import tumbnail5 from "../../assets/thumbnail5.png"
import tumbnail6 from "../../assets/thumbnail6.png"
import tumbnail7 from "../../assets/thumbnail7.png"
import tumbnail8 from "../../assets/thumbnail8.png"
import { APT_KEY, valueconverter } from '../../data'
import { Link } from 'react-router-dom'

function Recomended({ categoryId }) {

    const [apidata, setapidata] = useState([])

    const fetchdata = async () => {
        // recomended viedo data 
        const relatedvideoURL = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=18&regionCode=US&videoCategoryId=${categoryId}&key=${APT_KEY}`
        await fetch(relatedvideoURL).then(responce => responce.json()).then(data => setapidata(data.items))
    }

    useEffect(() => {
        fetchdata();
    }, [])

    return (
        <div className='recomended'>

            {apidata.map((item, index) => {
                return (
                    <Link to={`/video/${item.snippet.categoryId}/${item.id}`} className="side-video-list" key={index}>
                        <img src={item.snippet.thumbnails.medium.url} alt='gtr' />
                        <div className="video-info">
                            <h4>{item.snippet.title}</h4>
                            <p>{item.snippet.channelTitle}</p>
                            <p>{valueconverter(item.statistics.viewCount)} views</p>
                        </div>
                    </Link>
                )
            })}

            {/* <div className="side-video-list">
            <img src={tumbnail2} alt='gtr'/>
            <div className="video-info">
                <h4>Best gaming video on Youtube</h4>
                <p>GTR Gaming</p>
                <p>1.5k views</p>
            </div>
        </div>

        <div className="side-video-list">
            <img src={tumbnail3} alt='gtr'/>
            <div className="video-info">
                <h4>Best gaming video on Youtube</h4>
                <p>GTR Gaming</p>
                <p>1.5k views</p>
            </div>
        </div>

        <div className="side-video-list">
            <img src={tumbnail4} alt='gtr'/>
            <div className="video-info">
                <h4>Best gaming video on Youtube</h4>
                <p>GTR Gaming</p>
                <p>1.5k views</p>
            </div>
        </div>

        <div className="side-video-list">
            <img src={tumbnail5} alt='gtr'/>
            <div className="video-info">
                <h4>Best gaming video on Youtube</h4>
                <p>GTR Gaming</p>
                <p>1.5k views</p>
            </div>
        </div>

        <div className="side-video-list">
            <img src={tumbnail6} alt='gtr'/>
            <div className="video-info">
                <h4>Best gaming video on Youtube</h4>
                <p>GTR Gaming</p>
                <p>1.5k views</p>
            </div>
        </div>

        <div className="side-video-list">
            <img src={tumbnail7} alt='gtr'/>
            <div className="video-info">
                <h4>Best gaming video on Youtube</h4>
                <p>GTR Gaming</p>
                <p>1.5k views</p>
            </div>
        </div>

        <div className="side-video-list">
            <img src={tumbnail8} alt='gtr'/>
            <div className="video-info">
                <h4>Best gaming video on Youtube</h4>
                <p>GTR Gaming</p>
                <p>1.5k views</p>
            </div>
        </div> */}

        </div>
    )
}

export default Recomended
