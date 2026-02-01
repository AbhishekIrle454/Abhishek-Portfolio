import './Home.css'

function Home() {
    return (
        <section className="home" id="home">
            <div className="home-content">
                <h1>
                    Hi, I'm <span>Abhishek</span>
                </h1>

                <h2>Full stack Developer</h2>

                <p>
                    I build responsive and interactive web applications using modern
                    technologies like html,css,javascript,react,node.js,express.js,mongodb.
                </p>

                <div className="home-buttons">
                    <a href="https://drive.google.com/file/d/1WkJ6wufxZc_62VdAimhbG3d_d2333su8/view?usp=sharing" className="btn" target="_blank">
                        Download Resume
                    </a>
                </div>

                <div className="social-links">
                    <a href="https://github.com/" target="_blank">GitHub</a>
                    <a href="https://linkedin.com/" target="_blank">LinkedIn</a>
                </div>
            </div>
        </section>
    )
}
export default Home
