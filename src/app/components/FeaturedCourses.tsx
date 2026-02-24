import React from 'react'
import CourseData from '../data/music_courses.json'
import Link from 'next/link'
import { BackgroundGradient } from './ui/background-gradient'

interface Course{
        id: number,
        title: string,
        slug:string,
        description:string,
        price: number,
        instructor:string,
        isFeatured:boolean,
        
}

const FeaturedCourses = () => {
      
   const FeaturedCourses = CourseData.courses.filter((course:Course) => course.isFeatured)

  return (
    <div className='py-12 bg-gray-900'>
        
        <div>
            <div className="text-center">
                <h2 className='text-base text-teal-600 font-semibold tracking-wide uppercase'>
                    FEATURED COURSES</h2>
                <p className='mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl'>
                    Learn With The Best</p>
            </div>
        </div>
        <div className='mt-15 max-w-7xl mx-auto'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-9 gap-x-10 '>
              {
                FeaturedCourses.map((course:Course)=>(
                    <div key={course.id} className='flex justify-center '>
                       <BackgroundGradient className="flex flex-col rounded-[22px] bg-black overflow-hidden h-full max-w-sm border border-white/20">
                            <div className='p-4 sm:p-6 flex flex-col items-center text-center flex-grow'>
                                <p className="text-lg sm:text-xl text-white mt-4 mb-2">{course.title}</p>
                                <p className="text-sm text-neutral-400  flex-grow">{course.description}</p>
                                <Link href={`/courses/${course.slug}`} className='mt-4 px-2 py-2 rounded-lg border border-neutral-600 text-neutral-700 bg-white hover:bg-gray-100 transition duration-200'>
                                    View Course</Link>
                            </div>
                       </BackgroundGradient>
                    </div>
                ))
              }
        </div>
        </div>
        <div className='mt-20 text-center'>
             <Link href={"/courses"} className='px-3 py-3  rounded-lg border border-neutral-600 text-neutral-700 bg-white hover:bg-grey-100 transition duration-200'>
             View All Courses</Link>
            </div>
        
        </div>
  )
}

export default FeaturedCourses