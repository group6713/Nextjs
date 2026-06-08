import React from 'react'
import Head from 'next/head'
import Link from 'next/link'
import Navbar from '@/Components/Navbar'

const Home = () => {
  return (
    <div>
      <Head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css" integrity="sha512-2SwdPD6INVrV/lHTZbO2nodKhrnDdJK9/kg2XD1r9uGqPo1cUbujc+IYdlYdEErWNu69gVcYgdxlmVmzTWnetw==" crossorigin="anonymous" referrerpolicy="no-referrer" />
      </Head>
      <Navbar />
        <i className="fa-solid fa-heart"></i>
        Salom home page 
   
    </div>
  )
}

export default Home
