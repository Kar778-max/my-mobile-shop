import React from 'react'
import './BlokSearch.scss'
import { IoSearch } from "react-icons/io5";

const BlokSearch = () => {
  return (
    <div className='searchPorent'>
        <IoSearch className='img'/>
        <input type='text'placeholder='Search Game' />
    </div>
  )
}

export default BlokSearch