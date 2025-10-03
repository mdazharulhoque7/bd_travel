import React from 'react'
import './Navbar.css'
import Logo from '../../Logo/Logo'
import { FaChevronCircleDown } from 'react-icons/fa'
import tripImage from '../../../assets/trip-map.png'
import {services} from '../../../data'

const Navbar = () => {
  return (
    <nav className='flex navbar'>
      <Logo />
      <ul className='flex nav'>
        <li className="flex-center nav-item">
          <a href="#header" className="flex nav-link">Home</a>
      </li>
        <li className="flex-center nav-item">
          <a href="#services" className="flex nav-link">
            Services <FaChevronCircleDown className='chevron-icon' />
          </a>
          <div className="nav-drop">
            <div className="blur drop-wrapper">
              <div className="column left-column">
                <h2>Our Top Services</h2>
                <div>
                  {services.map((service, key) => (
                    <div className="flex service" key={key}>
                      <div className="icon"><service.icon /></div>
                      <div>
                        <h4>{service.title}</h4>
                        <p className="text-muted line-clamp-1">
                          { service.description}
                        </p>
                      </div>
                      </div>
                  ))}
                </div>
              </div>
              <div className="column">
                <p className="text-muted">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <a href="#services" className="btn btn-primary">All services</a>
                <a href="#about" className="btn">About Us</a>
                <div className="drop-image">
                  <img src={tripImage} alt="" />
                </div>
              </div>
            </div>
          </div>
      </li>
        <li className="flex-center nav-item">
          <a href="#destinations" className="flex nav-link">Destinations</a>
      </li>
        <li className="flex-center nav-item">
          <a href="#about" className="flex nav-link">About Us</a>
      </li>
        <li className="flex-center nav-item">
          <a href="#testimonials" className="flex nav-link">Testimonials</a>
      </li>
        <li className="flex-center nav-item">
          <a href="#contact" className="flex nav-link">Contact Us</a>
      </li>
      </ul>
      <div className="flex-center btn-wrapper">
        <a href="#" className="btn btn-primary get-started-btn">Get Started</a>
        <a href="#" className="btn signin-btn">Sign In</a>
      </div>
    </nav>
  )
}

export default Navbar