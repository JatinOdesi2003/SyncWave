import React from 'react'
import Navbar from '../components/Navbar.jsx'
import Layout from '../components/Layout.jsx'
import HeroSection from './../components/HeroSection.jsx';
import ProductDescription from '../components/ProductDescription.jsx';
function Home() {
  return (
    <Layout>
      <HeroSection/>
      <ProductDescription />
    </Layout>
  )
}

export default Home