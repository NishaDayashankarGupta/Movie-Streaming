import React, { useState, useEffect } from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import { Link } from 'react-router-dom'

import './About.css'

import { FaFilm } from "react-icons/fa6";
import { FaTv } from "react-icons/fa6";


const About = () => {

  // offer
  const [features, setfeatures] = useState([])
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const fetchOffers = async () => {
      try {

        const offers = await fetch('http://localhost:8000/api/offers')
        const data = await offers.json();
        setfeatures(data)

      } catch (error) {
        console.log(error);

      }
    }
    fetchOffers()
  }, [])


  // who we are

  const [whoweare, setWhoweare] = useState([])

  useEffect(() => {

    const fetchwhoweare = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/whoweare")
        const data = await response.json();
        // console.log(data);
        setWhoweare(data)

      } catch (error) {
        console.log(error);

      }
    }

    fetchwhoweare()
  }, [])


  // team

  const [team, setTeam] = useState([])

  useEffect(() => {

    const fetchTeam = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/team")
        const data = await response.json();
        setTeam(data);
        // console.log(data);


      } catch (error) {
        console.log(error);

      }
    }

    fetchTeam()
  }, [])


  return (
    <div>
      <Navbar />

      <section className='paragraph'>
        <div className="container">
          <div className="about-subtitle-name">
            <ul>
              <li><Link to='/'>Home</Link></li>
              <li><span>/</span></li>
              <li><span className='about-category'>About Us</span></li>
            </ul>
          </div>

          <div className="paragraph-container">
            <h2 className="title">About Us</h2>

            <p>
              LiveStreaming is a platform built for people who love watching
              movies, shows, and live entertainment online. We provide a smooth
              and simple streaming experience so users can enjoy their favorite
              content anytime and anywhere.
            </p>

            <div className="features">

              <div className="feature-card">
                <div className="icon">
                  <FaFilm />
                </div>
                <h3>Unlimited Streaming</h3>
                <p>Watch movies, shows and live content anytime without limits.</p>
              </div>

              <div className="feature-card">
                <div className="icon">
                  <FaTv />
                </div>
                <h3>HD Quality</h3>
                <p>Enjoy crystal clear HD and 4K streaming experience.</p>
              </div>

            </div>

            <Link to='/' className=' watch-btn'>Start Watching</Link>
          </div>
        </div>
      </section>

      {/* offer */}

      <section className="offer">
        <div className="container">
          <div className="offer-container">

            <div className="offer-img">
              {features.map((item, index) => (
                <div
                  key={item.id}
                  className={`above-img ${index === activeIndex ? 'active' : ''}`}
                >
                  <img src={item.imageUrl} alt={item.text} />
                </div>
              ))}
            </div>

            <div className="offer-content">
              <h2 className="title">What We Offer</h2>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis, ducimus!</p>

              <div className="offer-feature">
                <ul>
                  {features.map((item, index) => (
                    <li key={item.id}
                      className={index === activeIndex ? 'active' : ''}
                      onMouseEnter={() => setActiveIndex(index)}
                    >
                      {item.text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* who we are */}

      <section className="about-desc">
        <div className="container">
          <h1 className="title">Who We Are</h1>

          <p>  Welcome to our movie streaming platform, your ultimate destination for
            watching movies and entertainment online.
          </p>

          <div className="desc-features">
            {whoweare.map((item) => (
              <div key={item.id} className="feature-box">
                <img src={item.image} alt={item.title} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* team */}

      <section className="team">
        <div className="container">

          <div className="teamcontainer">
            <div className="team-left">
              <h1 className="title">Meet Our Team</h1>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Expedita, praesentium.
              </p>
              <Link to="/contact" className='watch-btn'>Join Our Team</Link>
            </div>

            <div className="team-right">
              {team.map((item) => (
                <div className="team-card" key={item.id}>
                  <div className="team-img">
                    <img src={item.img} alt={item.title} />
                  </div>

                  <div className="team-content">
                    <h3>{item.title} <span>({item.span})</span></h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
        
      </section>

      <Footer/>
    </div>
  )
}

export default About