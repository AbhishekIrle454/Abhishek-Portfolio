import './Home.css'
import profileImg from '../assets/profile.jpg'

function Home() {
    return (
        <section className="home" id="home">
            <div className="home-wrapper">

                {/* Profile Image */}
                <div className="home-image">
                    <img src={profileImg} alt="Abhishek profile" />
                </div>

                {/* Text Content */}
                <div className="home-content">
                    <h1>
                        Hi, I'm <span>Abhishek</span>
                    </h1>

                    <h2>Full Stack Developer</h2>

                    <p>
                        I build responsive and interactive web applications using modern
                        technologies like HTML, CSS, JavaScript, React, Node.js,
                        Express.js, and MongoDB.
                    </p>

                    <div className="home-buttons">
                        <a
                            href="https://drive.google.com/file/d/1WkJ6wufxZc_62VdAimhbG3d_d2333su8/view?usp=sharing"
                            className="btn"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Download Resume
                        </a>
                    </div>

                    <div className="social-links">
                        <a href="https://github.com/" target="_blank" rel="noreferrer">
                            GitHub
                        </a>
                        <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
                            LinkedIn
                        </a>
                    </div>
                </div>

            </div>
        </section>
    )
}

export default Home
