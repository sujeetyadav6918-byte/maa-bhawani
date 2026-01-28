// import React from 'react'
import SuperNavbar from './Navbar'
import TypewriterHeading from './Typewriter'
// import About from './Herosection'
import Footer from './Footer'
import Home from './Home'
import Herosection from './Herosection'






import React from 'react'
import ScrollToTop from './Scrolltop'

function Index() {
  return (
        <>
     <SuperNavbar />
     <TypewriterHeading/>
     <Home />
     <Herosection />
     <ScrollToTop/>

    <Footer />
</>
    
  )
}

export default Index