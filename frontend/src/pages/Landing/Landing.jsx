import React from 'react'
import Hero from '../../components/landing/Hero/Hero'
import FeaturedEvents from '../../components/landing/FeaturedEvents/FeaturedEvents'
import UpcomingEvents from '../../components/landing/UpcomingEvents/UpcomingEvents'
import Statistics from '../../components/landing/Statistics/Statistics'
import Categories from '../../components/landing/Categories/Categories'
import Sponsors from '../../components/landing/Sponsors/Sponsors'
import Testimonials from '../../components/landing/Testimonials/Testimonials'
import FAQ from '../../components/landing/FAQ/FAQ'
import About from '../../components/landing/About/About'
import Contact from '../../components/landing/Contact/Contact'
import './Landing.css'

export default function Landing() {
  return (
    <div className="landing-page">
      <Hero />
      <Sponsors />
      <FeaturedEvents />
      <Statistics />
      <Categories />
      <UpcomingEvents />
      <About />
      <Testimonials />
      <FAQ />
      <Contact />
    </div>
  )
}