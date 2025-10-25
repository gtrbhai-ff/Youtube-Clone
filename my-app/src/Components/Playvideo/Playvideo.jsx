import React, { useEffect, useState } from 'react'
import "./Playvideo.css"
import video1 from "../../assets/video.mp4"
import like from "../../assets/like.png"
import dislike from "../../assets/dislike.png"
import share from "../../assets/share.png"
import save from "../../assets/save.png"
import jack from "../../assets/jack.png"
import user_profile from "../../assets/user_profile.jpg"
import { APT_KEY, valueconverter } from '../../data'
import moment from 'moment'
import { useParams } from 'react-router-dom'


const Playvideo = () => {  // remove props { videoId }

    const {videoId} = useParams()

    const [channeldata, setchanneldata] = useState(null)
    const [apidata, setapidata] = useState(null)
    const [commentdata, setcommentdata] = useState([])

    const fetchVideoData = async () => {
        // fetching videos data

        const videoDetailsURl = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${APT_KEY}`
        await fetch(videoDetailsURl).then(responce => responce.json()).then(data => setapidata(data.items[0]))
    }

    const fetchotherdata = async () => {
        // fetching channel data

        const channeldataURL = `https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${apidata.snippet.channelId}&key=${APT_KEY}`
        await fetch(channeldataURL).then(responce => responce.json()).then(data => setchanneldata(data.items[0]))

        // fetching comment data

        const commentdataURL = `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Creplies&maxResults=10&videoId=${videoId}&key=${APT_KEY}`
        await fetch(commentdataURL).then(responce => responce.json()).then(data => setcommentdata(data.items))

    }


    useEffect(() => {
        fetchVideoData()
    }, [videoId])

    useEffect(() => {
        fetchotherdata()
    }, [apidata])


    return (
        <div className='play-video'>

            {/* <video src={video1} controls autoPlay muted></video> */}
            <iframe src={`https://www.youtube.com/embed/${videoId}?autoplay=1`} referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
            <h3>{apidata ? apidata.snippet.title : "Title"}</h3>

            <div className="play-video-info">

                <p>
                    {apidata ? valueconverter(apidata.statistics.viewCount) : "0"} views &bull;{" "}
                    {apidata ? moment(apidata.snippet.publishedAt).fromNow() : ""}
                </p>


                <div>
                    <span><img src={like} alt='gtr' />{apidata ? valueconverter(apidata.statistics.likeCount) : "0"}</span>
                    <span><img src={dislike} alt='gtr' /></span>
                    <span><img src={share} alt='gtr' />Share</span>
                    <span><img src={save} alt='gtr' />Save</span>
                </div>

            </div>

            <hr />

            <div className="publisher">
                <img src={channeldata ? channeldata.snippet.thumbnails.default.url : jack} alt='gtr' />
                <div>
                    <div>
                        <p>{apidata ? apidata.snippet.channelTitle : "Channel Name"}</p>
                        <span>{channeldata ? valueconverter(channeldata.statistics.subscriberCount) : "0"} Subscribers</span>
                    </div>
                </div>
                <button>Subscribe</button>
            </div>

            <div className="description">

                <p>{apidata ? (apidata.snippet.description).slice(0, 250) : "Desceription"}...</p>

                <hr />

                <h4>{apidata ? valueconverter(apidata.statistics.commentCount) : "10"} comments</h4>

                {commentdata.map((item, index) => {
                    return (
                        <div className="comment" key={index}>

                            <img src={item.snippet.topLevelComment.snippet.authorProfileImageUrl} alt='' />
                            <div>
                                <h3>{item.snippet.topLevelComment.snippet.authorDisplayName}<span>{moment(item.snippet.topLevelComment.snippet.publishedAt).fromNow()}</span></h3>
                                <p>{item.snippet.topLevelComment.snippet.textDisplay}</p>

                                <div className="comment-action">
                                    <img src={like} alt='gtr' /><span>{valueconverter(item.snippet.topLevelComment.snippet.likeCount)}</span>
                                    <img src={dislike} alt='gtr' />
                                </div>
                            </div>

                        </div>
                    )
                })}


                {/* <div className="comment">

                    <img src={user_profile} alt='gtr' />
                    <div>
                        <h3>limitlessfun<span>24 hr ago</span></h3>
                        <p>congratulations for 2.5k subscribers</p>

                        <div className="comment-action">
                            <img src={like} alt='gtr' /><span>122</span>
                            <img src={dislike} alt='gtr' />
                        </div>
                    </div>

                </div>

                <div className="comment">

                    <img src={user_profile} alt='gtr' />
                    <div>
                        <h3>limitlessfun<span>24 hr ago</span></h3>
                        <p>congratulations for 2.5k subscribers</p>

                        <div className="comment-action">
                            <img src={like} alt='gtr' /><span>122</span>
                            <img src={dislike} alt='gtr' />
                        </div>
                    </div>

                </div>

                <div className="comment">

                    <img src={user_profile} alt='gtr' />
                    <div>
                        <h3>limitlessfun<span>24 hr ago</span></h3>
                        <p>congratulations for 2.5k subscribers</p>

                        <div className="comment-action">
                            <img src={like} alt='gtr' /><span>122</span>
                            <img src={dislike} alt='gtr' />
                        </div>
                    </div>

                </div> */}

            </div>

        </div>
    )
}

export default Playvideo
