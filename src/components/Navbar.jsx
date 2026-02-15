import './navbar.css'
import { Moon } from 'lucide-react'
import { useEffect, useState } from 'react'

const fonts = [
  '"SN Pro", sans-serif',
  '"Playwrite NZ Basic", cursive',
  '"Bitcount Grid Double", system-ui',
  '"Rubik Distressed", system-ui',
  '"Birthstone", cursive',
  '"Arizonia", cursive',
  '"Macondo", cursive',
  '"Fontdiner Swanky", serif',
  '"Ruslan Display", sans-serif'
]

const Navbar = () => {
  const [font, setFont] = useState(fonts[0])

  useEffect(() => {
    const id = setInterval(() => {
      setFont((prev) =>
        fonts[(fonts.indexOf(prev) + 1) % fonts.length]
      );
    }, 4000)

    return () => clearInterval(id)
  }, [])

  return (
    <div className='navbar'>
      <div className='logo'>
        <h1>
          Dittya <span style={{ fontFamily: font, color: '#FF9C1B' }}>Maity</span>
        </h1>
      </div>

      <div className='theme-change'>
        <Moon />
      </div>
    </div>
  )
}

export default Navbar
