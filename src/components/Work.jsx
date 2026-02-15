import { useState } from 'react'
import './work.css'
import workData from '../../data/workData.js'

const Work = () => {
  const [activeFilter, setActiveFilter] = useState('All')
  const limitedData = workData.slice(0, 4)
  const filters = ['All', ...new Set(limitedData.map((item) => item.category))]

  const visibleItems = activeFilter === 'All' ? limitedData : limitedData.filter((item) => item.category === activeFilter)

  return (
    <section className='work'>
      <div className='work-header'>
        <h1>Portfolio</h1>
        <span className='work-title-line'></span>
      </div>

      <div className='work-filters'>
        {filters.map((filter) => (
          <button
            key={filter}
            className={`filter-button ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className='work-grid'>
        {visibleItems.map((item) => (
          <article key={item.id} className='work-card'>
            <div className='work-image' style={{ background: item.cover }} />
            <div className='work-card-body'>
              <span className='work-category'>{item.category}</span>
              <h3>{item.title}</h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Work
