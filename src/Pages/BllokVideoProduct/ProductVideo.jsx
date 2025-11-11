import React from 'react'

import Video2 from '../../assets/video/Galaxy S25 Edge_ Beyond slim _ Samsung.mp4'
const ProductVideo = () => {
  return (
    <div className='vidos'>
        <video controls autoPlay muted  loop>
                <source src={Video2} />
              </video>
    </div>
  )
}

export default ProductVideo