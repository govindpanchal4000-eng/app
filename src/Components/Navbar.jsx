import { useState } from 'react'
import { FcBusinessman, FcFilingCabinet, FcBriefcase } from "react-icons/fc";
import { IoIosLogIn } from "react-icons/io";
import { IoIosCreate } from "react-icons/io";
import { FaBarsStaggered } from "react-icons/fa6";
import { RiCloseLargeFill } from "react-icons/ri";
import { Link } from 'react-router-dom';

export default function Navbar() {
    const MANUEDATA  = [
        { name: 'Home', icons: <FcBusinessman className='text-3xl' />, link: '/' },
        { name: 'All user', icons: <FcBusinessman className='text-3xl' />, link: '/abcc' },
        { name: 'User input', icons: <FcBriefcase className='text-3xl' />, link: '/user-input' },
    ]
    const Auth = [
        { name:  'Log-in', Link: '/log-in', icons: <IoIosLogIn className='text-3xl' /> },
        { name: 'Sign-up', Link: '/log-in', icons: < IoIosCreate className='text-3xl' /> },
    ]
    return (
        <header className='p-5 z-o '>
            <nav className='flex justify-between bg-gradient-to-r from-red-500 via-red-300 to-red-100 hover:from-red-100  hover:to-red-500 transition duration-900 py-4 px-2 md:px-4 lg:px-15 xl:px-15 2xl:px-20  items-center rounded-full  '>
                <h1 className='border px-2 py-2 rounded-2xl'>GP.</h1>
                <ul className='lg:flex hidden gap-5  '>
                    {
                        MANUEDATA.map(({ name, icons, link }, i) => (
                            <Link to={link}>
                                <li className='flex gap-3 items-center hover:scale-125 duration-300 hover:zoom-90' key={i}>{icons}<h1>{name}</h1></li></Link>

                        ))
                    }
                </ul>
                <div className='lg:flex   gap-5 items-center'>
                    {
                        Auth.map(({ name, icons, link }, i) => (
                            <Link key={i} to={link}><button className='flex items-center gap-3'>{icons} <h1> {name}</h1></button></Link>
                        )
                        )}
                </div>
                <div onClick={() => SetOpen(!open)} className=''>
                    {
                        open ? <RiCloseLargeFill /> : <FaBarsStaggered />
                    }
                </div>
                {open && <div className='lg:hidden absolute w-full inset-s-0 top=18 px-10'>
                    <ul className='bg-white flex flex-col pb-5 items-center gap-5 rounded-b-lg'>

                        {
                            MANUEDATA.map(({ name, icons, link }, i) => (
                                <Link to={link}>
                                    <li key={i}>{icons} <h1>{name} </h1></li>
                                </Link>))
                        }
                        <div className=' flex gap-5 items-center '>
                            {
                                Auth.map(({ name, icons, link }, i) => { <Link key={i} to={link}><button className='flex items-center gap-3'>{icons} <h1>{name} </h1> </button></Link> })
                            }
                        </div>
                        <div onClick={()=>SetOpen(!open)}  >
                            open ? < RiCloseLargeFill />:<FaBarsStaggered />

                        </div>
                    </ul>
                </div>}
            </nav>
        </header>
    )
}
