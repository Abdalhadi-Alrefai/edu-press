import Articles from '@/components/Articles/Articles'
import BreakCrumb from '@/components/BreakCrumb/BreakCrumb'
import Footer from '@/components/Footer/Footer'
import NavBar from '@/components/NavBar/NavBar'
import React from 'react'

const BlogPage = () => {
  return (
    <>
          <div className="header fixed top-0 w-full z-50">
        <NavBar/>
        <BreakCrumb
          breakLinks={[
            { title: "Homepage", href: "home" },
            { title: "Blog", href: "blog" },
          ]}
        />
      </div>
      <Articles />
      <Footer />
      
    </>
  )
}

export default BlogPage
