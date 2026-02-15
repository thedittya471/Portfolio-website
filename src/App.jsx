import './App.css'
import { useState } from 'react'
import Navbar from './components/Navbar'
import ProfileCard from './components/ProfileCard'
import Header from './components/Header'
import Home from './components/Home'
import Resume from './components/Resume'
import Work from './components/Work'
import Contact from './components/Contact'

function App() {

  const [active, setActive] = useState(1)

  return (
    <div className='app'>
      <Navbar />
      <div className='main-layout'>
        <ProfileCard />
        <div className='content-column'>
          <Header active={active} setActive={setActive} />
          {active === 1 && <Home />}
          {active === 2 && <Resume />}
          {active === 3 && <Work />}
          {active === 4 && <Contact />}
        </div>
      </div>
    </div>
  )
}

export default App
