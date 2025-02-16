import Intro from '@/components/intro'
import RecentPosts from '@/components/recent-posts'
import RecentProjects from '@/components/recent-projects'
import React from 'react'

const Home = () => {
  return (
 <section className="pb-24 pt-40">
  <div className='container max-w-3xl'>
    <Intro />
    <RecentProjects />
    <RecentPosts />
  </div>
 </section>
  )
}

export default Home