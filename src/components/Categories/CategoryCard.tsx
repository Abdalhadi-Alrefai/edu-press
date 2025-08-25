import React from 'react'
import './CategoryCardStyle.css'
import Image, { StaticImageData } from 'next/image'

interface categoryProps {
    categoryIcon : string | StaticImageData,
    categoryTitle : string,
    coursesNum : string
}
const CategoryCard = ({ categoryIcon, categoryTitle, coursesNum } : categoryProps) => {
  return (
    <div className="category-card min-w-60 h-60 flex flex-col justify-center items-center border border-slate-300 rounded-3xl hover:scale-110 cursor-pointer transition-all shadow-lg duration-300">
      <div className="icon mb-6">
        <Image src={categoryIcon} alt={categoryTitle}  />
      </div>
      <h1 className="font-exo text-xl font-semibold text-black">
        {categoryTitle}
      </h1>
      <p className="mt-3 text-lg text-gray">{coursesNum}</p>
    </div>
  )
}

export default CategoryCard
