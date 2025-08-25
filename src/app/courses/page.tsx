import AllCourses from '@/components/AllCourses/AllCourses'
import BreakCrumb from '@/components/BreakCrumb/BreakCrumb'
import Featured from '@/components/Featured/Featured'
import Footer from '@/components/Footer/Footer'
import NavBar from '@/components/NavBar/NavBar'
import React from 'react'

const Courses = () => {
  return (
    <>
      <div className="header fixed top-0 w-full z-50">
        <NavBar />
        <BreakCrumb
          breakLinks={[
            { title: "Homepage", href: "" },
            { title: "Courses", href: "courses" },
          ]}
        />
      </div>
      <div className="cont w-11/12 mt-33 mx-auto flex gap-7 ">
        <AllCourses />
      </div>
      <Footer />
    </>
  )
}
export default Courses
