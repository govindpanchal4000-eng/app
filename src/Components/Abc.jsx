import {useEffect,useState} from 'react'
import axios from 'axios'

export default function Abc() {
const[data,setData]=useState([])
const [limit,setlimit]=useState(50)
const [page,setpage]=useState(1)
const [totalitems,settotalitems]=useState(0)
 const fatchdata= async ()=>{
    try {
        const url = `https://api.freeapi.app/api/v1/public/randomusers?page=${page}&limit=${limit}`

        const response= await axios.get(url)
        setData(response.data.data.data)
        settotalitems(response.data.data.data.totalitems)
        console.log(response.data.data.data)


    }
    catch(err){console.log(err.massage)}
 }
useEffect(()=>{
    fatchdata()
},[page,limit])
  return ( 
   <div className='min-h-screen bg-[#0f172a] p-6'>

    {/* Header */}
    <div className='
    flex flex-wrap justify-between items-center
    bg-gradient-to-r from-pink-500 via-red-400 to-orange-300
    rounded-3xl
    shadow-2xl
    px-6 py-5
    mb-10
    '>

        <h1 className='text-2xl font-bold text-white tracking-wide hover:zoom-120 hover:scale-120
                            duration-500 '>
            Random Users
        </h1>

        <select
            name=""
            id=""
            onClick={(e) => setlimit(e.target.value)}
            className='
            px-5 py-3
            rounded-2xl

            text-black
            font-semibold
            text-lg
            outline-none
            shadow-lg
            cursor-pointer
            hover:scale-105
            duration-300
            '
        >

            {
                [5, 10, 15, 20, 50, 100, 500].map((range, index) => (

                    <option
                        className='bg-amber-200 text-black'
                        key={index}
                    >
                        {range}
                    </option>

                ))
            }

        </select>

    </div>

    {/* Cards */}
    <div className='
    grid
    sm:grid-cols-2
    md:grid-cols-3
    lg:grid-cols-4
    xl:grid-cols-5
    gap-8
    '>

        {
            data.map((i, index) => (

                <div
                    className='
                    bg-white
                    rounded-3xl
                    overflow-hidden
                    shadow-2xl
                    hover:scale-105
                    hover:-translate-y-3
                    duration-300
                    border border-gray-200
                    '
                    key={index}
                >

                    {/* User Image */}
                    <div className='overflow-hidden'>

                        <img
                            className='
                            w-full
                            h-64
                            object-cover
                            hover:scale-110
                            duration-500
                            '
                            src={i.picture.large}
                            alt=""
                        />

                    </div>

                    {/* User Details */}
                    <div className='
                    bg-gradient-to-r from-red-500 via-pink-400 to-orange-300
                    p-5
                    text-white
                    '>

                        <h1 className='text-2xl font-bold mb-2'>
                            {i.name.title}
                        </h1>

                        <h1 className='text-lg'>
                            {i.name.first} {i.name.last}
                        </h1>

                        <h1 className='text-sm mt-3 break-words'>
                            📧 {i.email}
                        </h1>

                    </div>

                </div>

            ))
        }

    </div>

</div>
 )
  }