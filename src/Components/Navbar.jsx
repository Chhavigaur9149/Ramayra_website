import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className=' nav flex  items-center justify-between  height-'>
       
        <img className='ramayralogo' src='/ramayra.jpeg' alt='ramayra'/>
        <NavLink to='/'><h2 className='h2'>Home</h2></NavLink>
         <NavLink to='/service' >
      
         
    <li class=" h2 menu-item active-service">
      <a href="services.html">Services</a>
      <div class="service-dropdown">
        <div class="service-col">
          <h4>Enterprise IT Solutions</h4>
          <p>Enterprise Content Management</p>
          <p>Ecommerce & Stock Management</p>
          <p>CRMs & Business Applications</p>
          <p>Legacy Modernisation</p>
        </div>

        <div class="service-col">
          <h4>Internet of Things (IoT)</h4>
          <p>Home Automation</p>
          <p>Industrial Automation</p>
          <p>Smart Environment</p>
        </div>

        <div class="service-col">
          <h4>SaaS & Mobility</h4>
          <p>Redefining Software</p>
          <p>New Age Mobility</p>
        </div>

        <div class="service-col">
          <h4>DevOps & Cloud</h4>
          <p>Cloud Consulting</p>
          <p>Cloud Architecture</p>
          <p>Migration & Security</p>
        </div>
      </div>
    </li>



        </NavLink>
      
        <NavLink to='/carrer'><h2 className='h2'>Carrer</h2></NavLink>
        <NavLink to='/contact'>
        <h2 className='h2'>Contact</h2>
        </NavLink>
    
    </div>
  )
}

export default Navbar

