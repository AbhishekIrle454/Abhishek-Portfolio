import './Projects.css'
import HomigoImg from '../assets/Homigo.png'
import AssistenImg from '../assets/Assistent.png'

function Projects() {
    const projects = [
        {
            title: 'HOMIGO',
            description: 'It is a full-stack HOMIGO that is Airbnb clone where users can sign up, log in, browse property listings, view details, and book stays.',
            image: HomigoImg,
            github: 'https://github.com/AbhishekIrle454/Homigo',
        },
        {
            title: 'AI-Health-Assistant',
            description: 'AI-based Health Assistant that analyzes user symptoms and provides basic health guidance through an interactive interface. Integrated Google Gemini Free API to generate AI-driven health tips and preliminary recommendations. Built using HTML, CSS, JavaScript, React.js for the frontend, with Node.js, Express, and MongoDB for backend logic and data storage.',
            image: AssistenImg,
            github: 'https://github.com/AbhishekIrle454/AI-Health-Assistent',
        },
    ]

    return (
        <section className="projects" id="projects">
            <h2 className="section-title">Projects</h2>

            <div className="projects-grid">
                {projects.map((project, index) => (
                    <div className="project-card" key={index}>
                        <div className="project-image">
                            <img src={project.image} alt={project.title} />
                        </div>


                        <h3>{project.title}</h3>
                        <p>{project.description}</p>

                        <div className="project-links">
                            <a href={project.github} target="_blank">GitHub</a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Projects
