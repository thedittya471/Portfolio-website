import './resume.css'
import { FaBriefcase, FaGraduationCap } from 'react-icons/fa'
import skillsData from '../../data/skillsData.js'
import softSkillsData from '../../data/SoftSkillsData.js'
import experienceData from '../../data/experienceData.js'
import educationData from '../../data/educationData.js'

const Resume = () => {
  return (
    <section className='resume'>
      <div className='resume-header'>
        <h1>Resume</h1>
        <span className='resume-title-line' aria-hidden='true'></span>
      </div>

      <div className='resume-top'>
        <div className='resume-column'>
          <div className='resume-column-title'>
            <FaGraduationCap className='resume-icon' />
            <h2>Education</h2>
          </div>
          <div className='resume-cards'>
            {educationData.map((item) => (
              <div key={item.id} className='resume-card'>
                <span className='resume-year'>{item.year}</span>
                <h3 className='resume-role'>{item.degree}</h3>
                <p className='resume-org'>{item.institution}</p>
              </div>
            ))}
          </div>
        </div>

        <div className='resume-column'>
          <div className='resume-column-title'>
            <FaBriefcase className='resume-icon' />
            <h2>Experience</h2>
          </div>
          <div className='resume-cards'>
            {experienceData.map((item, index) => (
              <div key={`${item.title}-${index}`} className='resume-card'>
                <span className='resume-year'>{item.duration}</span>
                <h3 className='resume-role'>{item.title}</h3>
                <p className='resume-org'>{item.company}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className='resume-skills'>
        <div className='skills-column'>
          <h2>Work Skills</h2>
          <div className='skills-list'>
            {skillsData.map((skill) => (
              <span key={skill} className='skill-pill'>
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className='skills-column'>
          <h2>Soft Skills</h2>
          <div className='skills-list'>
            {softSkillsData.map((skill) => (
              <span key={skill} className='skill-pill'>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Resume
