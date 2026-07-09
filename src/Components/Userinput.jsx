import { useState } from 'react'

export default function UserInput() {

    const [value, setValue] = useState()
    const [result, setResult] = useState('Result')


    return (
        <div className=' bg-gradient-to-r from-red-500 via-blue-600 to-red-400 h-screen flex justify-center items-center'>

            <div className=' shadow-lg w-100 h-100  items-center flex flex-col gap-15 rounded-2xl'>
                <h1 className='text-center text-3xl font-semibold mt-10'>User Input</h1>
                <input onChange={(e) => setValue(e.target.value)} className='border hover:zoom-105 rounded-2xl h-10 w-80 pl-28' type="text" 
                placeholder='Enter a Number...' />

                <div className='flex flex-col r gap-2 justify-center items-center  w-full   '>
                    <button className='border w-full rounded-t-2xl ' onClick={() => setResult(value % 2 == 0 ? "Even" : "Odd")}>Even & Odd</button>
                    <button className='border w-full rounded-b-2xl' onClick={() => setResult(value > 0 ? "Pos" : "Neg")}>Pos & Neg</button>
                </div>
                <p className='border flex justify-center items-center w-10 h-10  rounded-full ' >{result} </p>


            </div>
        </div>
    )
}