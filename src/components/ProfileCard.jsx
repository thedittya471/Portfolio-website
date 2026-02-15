import './profileCard.css'
import { FaInstagram, FaTwitter, FaLinkedin, FaGithub } from 'react-icons/fa'
import CardData from '../../data/data.js'
import AvatarImg from '../assets/profile-avatar.png'

const ProfileCard = () => {
  return (
    <div className='profile-card'>
      <div className='avatar'>
        <img src={AvatarImg} alt='Profile Avatar' />
      </div>
      <h2 className='name'>Dittya Maity</h2>
      <h3 className='career-details'>FullStack Developer</h3>

      <div className='social-icons'>
        <a href='https://www.instagram.com/_dittya__maity_' target='_blank' rel='noreferrer'>
          <FaInstagram />
        </a>
        <a href='https://twitter.com/dittyamaity' target='_blank' rel='noreferrer'>
          <FaTwitter />
        </a>
        <a href='https://www.linkedin.com/in/dittya-maity25150/' target='_blank' rel='noreferrer'>
          <FaLinkedin />
        </a>
        <a href='https://github.com/thedittya471' target='_blank' rel='noreferrer'>
          <FaGithub />
        </a>
      </div>

      <div className='contact-card'>
        {CardData.map((card) => (
          <div key={card.id} className='card-item'>
            <img src={card.logo} alt={card.title} className='card-logo' />
            <div className='card-content'>
              <h4 className='card-title'>{card.title}</h4>
              <p className='card-details'>{card.details}</p>
            </div>
          </div>
        ))}

        <div className='resume-download'>
          <a href='/Resume-Dittya%20Maity.pdf' download className='resume-link'>
            <button type='button'>Download Resume</button>
          </a>
        </div>
      </div>

    </div>
  )
}

export default ProfileCard
