import React from 'react'
import { Link } from 'react-router-dom'
import { FaFacebook, FaInstagram, FaXTwitter } from 'react-icons/fa6'

import './Footer.css'

const mustWatch = ["Osiris", "Thamma", "The Girlfriend", "Kaantha", "Ne Zha 2", "Idli Kadai"];

const explore = [
    { name: "Action", id: 28 },
    { name: "Romance", id: 10749 },
    { name: "Crime", id: 80 },
    { name: "Comedy", id: 35 },
    { name: "Mystery", id: 9648 },
    { name: "Sci-Fi", id: 878 },
    { name: "Horror", id: 27 },
    { name: "Family", id: 10751 },
    { name: "Animation", id: 16 },
    { name: "Music", id: 10402 },
]

const help = [
    { name: "My Account", path: "/account" },
    { name: "Contact Us", path: "/contact" },
    { name: "About Us", path: "/about" },
    { name: "Privacy Policy", path: "/privacy" },
    { name: "Terms & Conditions", path: "/terms" },
];

const Footer = () => {
    return (
        <section className="footer">
            <div className="container">

                <div className="footer-container">

                    {/* Column 1: logo, text, social */}
                    <div className="contentone">
                        <div className="logo">
                            <Link to="/">Live <span>Streaming</span></Link>
                        </div>

                        <div className="detail">
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui, vitae.</p>
                        </div>

                        <div className="social">
                            <h4>Connect with us</h4>
                            <ul className="social-icon">
                                <li><a href="#"><FaFacebook /></a></li>
                                <li><a href="#"><FaInstagram /></a></li>
                                <li><a href="#"><FaXTwitter /></a></li>
                            </ul>
                        </div>
                    </div>

                    {/* Column 2: must watch */}
                    <div className="contenttwo">
                        <h2 className="content-heading">Must Watch Movies</h2>
                        <ul className="watch-category">
                            {mustWatch.map((movie) => (
                                <li key={movie}>
                                    <a href="#">{movie}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: explore */}
                    <div className="contentthree">
                        <h2 className="content-heading">Explore</h2>
                        <ul className="explore-category">
                            {explore.map((genre) => (
                                <li key={genre.id}>
                                    <Link to={`/genre/${genre.id}/${genre.name}`}>{genre.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: help */}
                    <div className="contentfour">
                        <h2 className="content-heading">Help</h2>
                        <ul className="help-category">
                            {help.map((item) => (
                                <li key={item.path}>
                                    <Link to={item.path}>{item.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                <div className="footerbottom">
                    <p>
                        Copyright <Link to="/">Live <span>Streaming</span></Link> | All Right Reserved
                    </p>
                </div>
            </div>
        </section>
    )
}

export default Footer