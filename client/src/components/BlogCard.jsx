import React from 'react'
import { useNavigate } from 'react-router-dom';

const BlogCard = ({blog}) => {

    const {title, description, category, image, _id} = blog;
    const navigate = useNavigate()

  return (
    <div onClick={()=> navigate(`/blog/${_id}`)} className='w-full rounded-xl overflow-hidden bg-white shadow-sm hover:-translate-y-1 hover:shadow-primary/20 duration-300 cursor-pointer'>
      <img src={image} alt="" className='aspect-video w-full object-cover'/>
      <span className='ml-5 mt-4 px-3 py-1 inline-block bg-primary/20 rounded-full text-primary text-xs'>{category}</span>
      <div className='p-5'>
        <h5 className='mb-2 font-medium text-gray-900 line-clamp-2 min-h-12'>{title}</h5>
        <p className='mb-3 text-xs leading-5 text-gray-600' dangerouslySetInnerHTML={{"__html": description.slice(0,80)}}></p>
      </div>
    </div>
  )
}

export default BlogCard
