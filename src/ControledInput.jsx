import { BiErrorCircle } from "react-icons/bi";
import React, { useState } from 'react'

const ControledInput = () => {
    let [name, setName] = useState('')
    let [error, setError] = useState(false)
    const handleChange = (e) => {
        e.preventDefault()
        if (name) {
            setError(false)

            // console.log(e)
            console.log(name)
            setName('')
        } else {
            setError(true)
        }
    }

    return (
        <>
            <div className="border container w-4/5 mx-auto my-3 p-4 border-2 shadow-xl shadow-blue-300 rounded-xl">
                <h1 className="text-2xl underline font-bold uppercase font-serif text-center">Form</h1>
                <form onSubmit={handleChange}>
                    <div className="flex gap-4 items-center">
                        <label htmlFor="name" className='text-gray-600 font-mono'>Name:</label>
                        <div className="">

                            <input
                                type="text"
                                id='name'
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className='outline-0 p-1 border cursor-pointer rounded-md'
                            />
                            <div className={`flex gap-3 text-red-800 text-xs font-medium items-center ${error ? '' : 'hidden'}`}>
                                <BiErrorCircle /><p className="text-xs text-mono text-red-800">Name is empty</p>
                            </div>
                        </div>
                    </div>
                    <button className="bg-green-400 p-2 mx-auto text-center rounded-md">send</button>
                </form>
            </div>
        </>
    )
}

export default ControledInput