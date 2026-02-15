import './header.css'
import headerData from '../../data/headerData.js'

const Header = ({ active, setActive }) => (
  <div className='header'>
    <div className='nav-container'>
      {headerData.map((item) => (
        <button
          key={item.id}
          className={`nav-button ${active === item.id ? 'active' : ''}`}
          onClick={() => setActive(item.id)}
        >
          <img src={item.logo} alt={item.title} className='nav-icon' />
          <p>{item.title}</p>
        </button>
      ))}
    </div>
  </div>
)

export default Header
