import React from 'react'
import imgPath from '../assets/icon.png'




export default function RecentCard() {
  return (
    <div className='flex items-center justify-between w-11/12 mx-auto mt-3 mb-1 w-max-5xl'>
        <div className='flex items-stretch gap-x-3'>
            <img src={imgPath} alt="project logo" className='w-[60px] object-cover rounded bg-emerald-400'/>
            <div className=''>
                <h2 className='font-semibold '>New Website</h2>
                <p className='text-xs font-normal text-gray-500'>visited a day ago</p>
                <p className='text-sm font-normal text-gray-500'>An application created by Anshu.</p>
            </div>

        </div>
        <p className='font-medium text-gray-700 hover:underline'>View Here</p>

    </div>
  )
}
