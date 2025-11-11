import React from 'react'
import './Nav.scss'
import { NavLink } from 'react-router-dom'

const Nav = () => {
  return (
    <div className='Navigate'>
        <NavLink to='/'>Home</NavLink>
        <NavLink to='/product'>Product</NavLink>
        <NavLink to='/news'>News</NavLink>
       
    </div>
  )
}

export default Nav