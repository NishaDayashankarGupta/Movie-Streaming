import React from 'react'
import './VideoModel.css'

const VideoModel = () => {
  return (
    <div>
        <div className="model-box">
            <button>x</button>
            <iframe 
            src=''
            title='Player'
            allow='autoplay; fullscreen'
            allowFullScreen
            />
        </div>
    </div>
  )
}

export default VideoModel