import React from 'react'
import './Clic.scss'
import { NavLink } from 'react-router-dom'
import { GrLinkNext } from "react-icons/gr";

const Clic = () => {
  return (
    <>
        <NavLink to='/product' className='link'>
            <button>
                տեսնել բոլորը
                <GrLinkNext />
            </button>
        </NavLink>
    </>
  )
}

export default Clic