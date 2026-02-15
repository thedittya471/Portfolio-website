import './home.css'
import homeWork from '../../data/homeWork.js'

const Home = () => (
    <div className='home'>
        <div className='section-title'>
            <h1>ABOUT ME</h1>
            <span className='title-line' aria-hidden='true'></span>
        </div>
        <div className='section-description'>
            <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo dicta rerum quaerat a architecto eveniet porro praesentium, nobis aut necessitatibus consequuntur commodi excepturi veritatis delectus. Repellat adipisci officia ratione veritatis amet voluptate, fugit eos? Unde facilis blanditiis eum officia a deserunt delectus iste quos error.
            </p>
        </div>
        <div className='work-title'>
            <h2>What I do!</h2>
        </div>
        <div className='work-cards'>
            {homeWork.map((item) => (
                <div key={item.id} className='work-card'>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                </div>
            ))}
        </div>
    </div>
)

export default Home
