import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from 'react-bootstrap/Navbar';
import { Container, Nav, Button } from 'react-bootstrap';
import Carousel from 'react-bootstrap/Carousel';
import p2 from '../../images/p2.jpg'
import p3 from '../../images/p3.jpg'
import AllPropertiesCards from '../user/AllPropertiesCards';

const Home = () => {
   const [index, setIndex] = useState(0);

   const handleSelect = (selectedIndex) => {
      setIndex(selectedIndex);
   };

   return (
      <>
         <Navbar expand="lg" className="bg-body-tertiary">
            <Container fluid>
               <Navbar.Brand><h2>RentEase</h2></Navbar.Brand>
               <Navbar.Toggle aria-controls="navbarScroll" />
               <Navbar.Collapse id="navbarScroll">
                  <Nav className="me-auto my-2 my-lg-0" navbarScroll />
                  <Nav>
                     <Link to="/">Home</Link>
                     <Link to="/login" className="ms-3">Login</Link>
                     <Link to="/register" className="ms-3">Register</Link>
                  </Nav>
               </Navbar.Collapse>
            </Container>
         </Navbar>

         <div className='home-body'>
            <Carousel activeIndex={index} onSelect={handleSelect}>
               <Carousel.Item>
                  <img
                     className="d-block w-100"
                     src={p2}
                     alt="Property slide 1"
                  />
               </Carousel.Item>
               <Carousel.Item>
                  <img
                     className="d-block w-100"
                     src={p3}
                     alt="Property slide 2"
                  />
               </Carousel.Item>
            </Carousel>
         </div>

         <div className='property-content'>
            <div className='text-center'>
               <h1 className='m-1 p-5'>All Properties that you may look for</h1>
               <p style={{ fontSize: 15, fontWeight: 800 }}>
                  Want to post your Property?{" "}
                  <Link to="/register">
                     <Button variant='outline-info'>Register as Owner</Button>
                  </Link>
               </p>
            </div>

            <Container>
               <AllPropertiesCards />
            </Container>
         </div>
      </>
   )
}

export default Home;
