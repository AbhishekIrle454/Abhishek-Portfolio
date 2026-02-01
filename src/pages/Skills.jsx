import './Skills.css'

function Skills() {
    const skills = [
        'HTML',
        'CSS',
        'JavaScript',
        'React',
        'Git',
        'GitHub',
        'Responsive Design',
        'REST API',
        'Node.js',
        'Express.js',
        'MongoDB',
        'OOPS',
        'Java',
        'DSA']

    return (
        <section className="skills" id="skills">
            <h2 className="section-title">Skills</h2>

            <div className="skills-grid">
                {skills.map((skill, index) => (
                    <div className="skill-card" key={index}>
                        {skill}
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Skills
