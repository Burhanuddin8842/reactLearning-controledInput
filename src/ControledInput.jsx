import React from 'react'

const ControledInput = () => {
  return (
    <>
        <div className="border container w-4/5 mx-auto my-3 p-4 border-2 shadow-xl shadow-blue-300 rounded-xl">
            <h1 className="text-2xl underline font-bold uppercase font-serif text-center">Form</h1>
            <form action="">
                <div className="flex gap-4 items-center">
                    <label htmlFor="name" className='text-gray-600 font-mono'>Name:</label>
                    <input type="text" id='name' className='outline-0 p-1 border cursor-pointer rounded-md' />
                </div>
            </form>
        </div>
    </>
  )
}

export default ControledInput