import React from 'react'
import './BlokvidoHome.scss'
import Video1 from '../../assets/video/Introducing iPhone 17 Pro Trailer Official Design _ Apple Event.mp4'

const BlokvideoHome = () => {
  return (
    <div className='vidos'>
      <video  controls autoPlay muted  loop>
        <source src={Video1} />
      </video>
    </div>
  )
}

export default BlokvideoHome