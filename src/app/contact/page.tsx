import React from 'react'

const page = () => {
  return (
    <div className='min-h-screen py-12 pt-36 mt-5'>
           <h1 className='text-lg text-center md:text-7xl font-bold font-sans mb-8'>Contact Us</h1>
           <p className='max-w-md mx-auto text-center text-sm text-neutral-400'>We're here to help with any questions about our courses, programs,
             or events. Reach out and let us know how we can assist you in your musical journey.</p>

             <form className='mt-10 flex flex-col items-center'>
                  <input type="text" placeholder='Your Name' className='w-full max-w-md mx-auto mt-2 p-3 rounded-lg border border-slate-100 bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-teal-500 ' />
                  <textarea placeholder='Your Message' className='w-full max-w-md mx-auto mt-6 p-3 rounded-lg border border-slate-100 bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-teal-500 h-40 resize-none' />
                  <button type='submit' className='mt-6 px-4 py-3 rounded-lg border border-neutral-600 text-neutral-100  hover:bg-gray-100 transition duration-200 bg-teal-600'>
                    Send Message</button>
             </form>
    </div>
  )
}

export default page