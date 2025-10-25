import React, { useEffect, useState } from 'react'
import "./Feed.css"
import tumbnail1 from "../../assets/thumbnail1.png"
import tumbnail2 from "../../assets/thumbnail2.png"
import tumbnail3 from "../../assets/thumbnail3.png"
import tumbnail4 from "../../assets/thumbnail4.png"
import tumbnail5 from "../../assets/thumbnail5.png"
import tumbnail6 from "../../assets/thumbnail6.png"
import tumbnail7 from "../../assets/thumbnail7.png"
import tumbnail8 from "../../assets/thumbnail8.png"
import { Link } from 'react-router-dom'
import {APT_KEY, valueconverter} from "../../data"
import moment from 'moment'


function Feed({ category }) {

  // const APT_KEY = "AIzaSyBB3v5ujUOFq1C-VZneORF142Wkkj3Ke98"

  const [data, setdata] = useState([]);

  const fetchdata = async () => {
    const videolistURL = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=IN&videoCategoryId=${category}&key=${APT_KEY}`

    await fetch(videolistURL).then(response => response.json()).then(data => setdata(data.items))
  }

  useEffect(() => {
    fetchdata();
  }, [category])


  return (
    <div className="feed">

      {data.map((item, index) => {
        return (
          <Link to={`video/${item.snippet.categoryId}/${item.id}`} className='card' key={index}>
            <img src={item.snippet.thumbnails.medium.url} alt='gtr' />
            <h2>{item.snippet.title}</h2>
            <h3>{item.snippet.channelTitle}</h3>
            <p>{valueconverter(item.statistics.viewCount)} views &bull;  {moment(item.snippet.publishedAt).fromNow()}</p>
          </Link>
        )
      })}



      {/* <div className='card'>
        <img src={tumbnail2} alt='gtr' />
        <h2>Best channel for learning coading</h2>
        <h3>Great Stack</h3>
        <p>15k views &bull; 2days ago</p>
      </div>

      <div className='card'>
        <img src={tumbnail3} alt='gtr' />
        <h2>Best channel for learning coading</h2>
        <h3>Great Stack</h3>
        <p>15k views &bull; 2days ago</p>
      </div>

      <div className='card'>
        <img src={tumbnail4} alt='gtr' />
        <h2>Best channel for learning coading</h2>
        <h3>Great Stack</h3>
        <p>15k views &bull; 2days ago</p>
      </div>

      <div className='card'>
        <img src={tumbnail5} alt='gtr' />
        <h2>Best channel for learning coading</h2>
        <h3>Great Stack</h3>
        <p>15k views &bull; 2days ago</p>
      </div>

      <div className='card'>
        <img src={tumbnail6} alt='gtr' />
        <h2>Best channel for learning coading</h2>
        <h3>Great Stack</h3>
        <p>15k views &bull; 2days ago</p>
      </div>

      <div className='card'>
        <img src={tumbnail7} alt='gtr' />
        <h2>Best channel for learning coading</h2>
        <h3>Great Stack</h3>
        <p>15k views &bull; 2days ago</p>
      </div>

      <div className='card'>
        <img src={tumbnail8} alt='gtr' />
        <h2>Best channel for learning coading</h2>
        <h3>Great Stack</h3>
        <p>15k views &bull; 2days ago</p>
      </div>


      <div className='card'>
        <img src={tumbnail1} alt='gtr' />
        <h2>Best channel for learning coading</h2>
        <h3>Great Stack</h3>
        <p>15k views &bull; 2days ago</p>
      </div>

      <div className='card'>
        <img src={tumbnail2} alt='gtr' />
        <h2>Best channel for learning coading</h2>
        <h3>Great Stack</h3>
        <p>15k views &bull; 2days ago</p>
      </div>

      <div className='card'>
        <img src={tumbnail3} alt='gtr' />
        <h2>Best channel for learning coading</h2>
        <h3>Great Stack</h3>
        <p>15k views &bull; 2days ago</p>
      </div>

      <div className='card'>
        <img src={tumbnail4} alt='gtr' />
        <h2>Best channel for learning coading</h2>
        <h3>Great Stack</h3>
        <p>15k views &bull; 2days ago</p>
      </div>

      <div className='card'>
        <img src={tumbnail5} alt='gtr' />
        <h2>Best channel for learning coading</h2>
        <h3>Great Stack</h3>
        <p>15k views &bull; 2days ago</p>
      </div>

      <div className='card'>
        <img src={tumbnail6} alt='gtr' />
        <h2>Best channel for learning coading</h2>
        <h3>Great Stack</h3>
        <p>15k views &bull; 2days ago</p>
      </div>

      <div className='card'>
        <img src={tumbnail7} alt='gtr' />
        <h2>Best channel for learning coading</h2>
        <h3>Great Stack</h3>
        <p>15k views &bull; 2days ago</p>
      </div>

      <div className='card'>
        <img src={tumbnail8} alt='gtr' />
        <h2>Best channel for learning coading</h2>
        <h3>Great Stack</h3>
        <p>15k views &bull; 2days ago</p>
      </div>
 */}
    </div>
  )
}

export default Feed
