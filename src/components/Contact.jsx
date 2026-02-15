import './contact.css'
import { FaPhoneAlt } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'

const Contact = () => {
  return (
    <section className='contact'>
      <div className='contact-header'>
        <h1>Contact</h1>
        <span className='contact-title-line'></span>
      </div>

      <div className='contact-cards'>
        <div className='contact-card contact-card--accent'>
          <div className='contact-card-title'>
            <FaPhoneAlt className='contact-icon' />
            <h3>Phone:</h3>
          </div>
          <p>+91 8825394936</p>
        </div>

        <div className='contact-card'>
          <div className='contact-card-title'>
            <MdEmail className='contact-icon' />
            <h3>Email:</h3>
          </div>
          <p>dittyamaity@gmail.com</p>
        </div>
      </div>

      <div className='contact-form-card'>
        <p>
          I am always open to discussing <strong>new projects</strong>, <strong>opportunities in tech world</strong>, <strong>partnerships</strong> and more so <strong>mentorship</strong>.
        </p>

        <form className='contact-form'>
          <label className='form-field'>
            <span>Name:</span>
            <input type='text' placeholder='Enter your name' />
          </label>
          <label className='form-field'>
            <span>Email:</span>
            <input type='email' placeholder='Enter your email' />
          </label>
          <label className='form-field'>
            <span>Message:</span>
            <textarea rows='3' placeholder='Write your message' />
          </label>
          <button type='submit' className='contact-submit'>Submit</button>
        </form>
      </div>
    </section>
  )
}

export default Contact
