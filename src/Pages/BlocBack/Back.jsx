import React from 'react'
import './Back.scss'
import { NavLink } from 'react-router-dom'
import { GrLinkPrevious } from "react-icons/gr";

const Back = () => {
    return (
        <div className='backPornt'>
            <NavLink to='/'>
                <button>
                     <GrLinkPrevious />
                    Go back
                   

                </button>
            </NavLink>
        </div>
    )
}

export default Back