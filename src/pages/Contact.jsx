import React from 'react'

const Contact = () => {
  return (
   <>
   <div className='contact-banner'>
   <div className='contact'>
    <h1 className='contact-us'>Contact-Us</h1>
    <p className='contact-p'>Have queries? please fill up the contact details below to get in touch with us promptly.</p>
   </div>
   <section class="contact-section">
      <div class="contact-card">
        <h2>CONTACT US</h2>

        <form>
          <input type="text" placeholder="Enter Name" />

          <div class="row">
            <input type="email" placeholder="Enter Email" />
            <input type="text" placeholder="Contact No." />
          </div>

          <textarea placeholder="Message"></textarea>

          <button type="submit">SUBMIT</button>
        </form>
      </div>
    </section>
    <div class="map-container">
        <iframe
          src="https://www.google.com/maps?q=Sudofire%20Technologies%20Gurugram&output=embed"
          allowfullscreen=""
          loading="lazy">
        </iframe>
        </div>
        </div>

        <footer className='footer'>
      <div className='footer-container'>
        <div className='footer-box'>
          <span className='logo-text'>Rama
          <span className='highlight'>yra</span>
          <sub className='reg'>&#174;</sub>
          </span>
          <p> Founded in 2025 Ramayra is recognised as an Innovative Solution
        Provider by D.P.I.I.T for developing a framework that enables our
        developers to be more efficient with their coding skills.</p>
        </div>
           <div class="footer-box">
      <h3><strong>SERVICES</strong></h3>
      <ul>
        <li>Enterprise Content Management</li>
        <li>Internet Of Things (IoT)</li>
        <li>SaaS & Mobility Solutions</li>
        <li>DevOps & Cloud Services</li>
      </ul>
    </div>

      
    <div class="footer-box">
      <h3><strong>CONTACT INFO</strong></h3>
      <p>🌐 WEBSITE: https://Ramayra.com</p>
      <p>✉ EMAIL: sales@Ramayra.com</p>
      <p>📞 PHONE: +91 88268 59368</p>
      <p>
        📍 OFFICE LOCATION:<br/>
        Sudofire Technologies, 1st Floor,<br/>
        Landmark Cyberpark, Sector 67,
        Gurugram, Haryana
      </p>
    </div>
  



      </div>
        <div className='footer-social'>
          <h4><strong>FOLLOW US</strong></h4>
        <div className="social-icons">
      <a href="#"><i class="fab fa-facebook-f"></i></a>
      <a href="#"><i class="fab fa-linkedin-in"></i></a>
      <a href="#"><i class="fab fa-whatsapp"></i></a>
      <a href="#"><i class="fab fa-instagram"></i></a>
      </div>

    </div>

    </footer>


    
          
  
      
      
      
      </>


    

   
  )
}

export default Contact
