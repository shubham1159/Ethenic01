import React from 'react'
import TopSelling from './Pages/TopSelling'
import HotProducts from './Pages/HotProducts'
import Recommended from './Pages/Recommended'
import Daily from './Pages/Daily'
import Testimonial from './Pages/Testimonial'
import NewsLetter from './Pages/NewsLetter'
import MarqueeBrands from './Pages/MarqueeBrands'
import Hero from './Pages/HeroBanner'
import CategorySection from './Pages/Category'
import VideoSection from './Pages/VideoSection'
import Gallery from './Pages/Gallery'
import Feature from './Pages/Feature'

const Wrapper = () => {
  return (
    <>
      {/* <HeroSection/> */}
      <Hero/>
      <CategorySection/>
      <TopSelling/>
      <HotProducts/>
      <VideoSection/>
      {/* <Recommended/> */}
      <Daily/>
      <Testimonial/>
      <Feature/>
      {/* <MarqueeBrands/> */}
      <NewsLetter/>
      <Gallery/>
    </>
  )
}

export default Wrapper
