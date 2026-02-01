import './About.css'

function About() {
    return (
        <section className="about" id="about">
            <h2 className="section-title">About Me</h2>

            <div className="about-content">
                <div className="about-text">
                    <p>
                        I am a passionate full stack developer focused on building modern,
                        responsive, and user-friendly web applications. I enjoy turning
                        complex problems into simple, beautiful interfaces.
                    </p>


                </div>

                <div className="about-info">
                    <div className="info-box">
                        <h3>Experience</h3>
                        <p>Fresher / Entry-Level</p>
                    </div>

                    <div className="info-box">
                        <h3>Education</h3>
                        <p>B-Tech in Computer Engineering || Diploma in Computer Technology
                        </p>
                    </div>

                    <div className="info-box">
                        <h3>Location</h3>
                        <p>Nashik-maharashtra-india</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
