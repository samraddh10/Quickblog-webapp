import React from 'react'

const Newsletter = () => {
  return (
    <div className='flex flex-col items-center justify-center text-center space-y-2 my-32'>
      <h1 className='md:text-4xl text-2xl font-semibold'>Never Miss a Blog!</h1>
      <p className='md:text-lg text-gray-500/70 pb-8'>Subscribe to get the latest blog, new tech, and exclusive news.</p>
      <form className='flex w-full max-w-2xl flex-col gap-3 px-4 sm:flex-row sm:items-center sm:gap-0'>
        <input className='h-12 w-full rounded-xl border border-gray-300 px-4 text-gray-500 outline-none sm:rounded-r-none sm:border-r-0' type="text" placeholder='Enter your email id' required/>
        <button type='submit' className='h-12 rounded-xl bg-primary/80 px-8 text-white transition-all hover:bg-primary cursor-pointer sm:rounded-l-none md:px-12'>Subscribe</button>
      </form>
    </div>
  )
}

export default Newsletter
