import './Contact.css'
import emailjs from '@emailjs/browser'
import { useRef, useState } from 'react'

function Contact() {
    const form = useRef()
    const [open, setOpen] = useState(false)

    const sendEmail = (e) => {
        e.preventDefault()

        emailjs
            .sendForm(
                'service_66amjs9',
                'template_edkwunx',
                form.current,
                'z0HdD6UBoDVhsrqSN'
            )
            .then(
                () => {
                    alert('Message sent successfully!')
                    form.current.reset()
                    setOpen(false)
                },
                () => {
                    alert('Failed to send message. Try again.')
                }
            )
    }

    return (
        <section className="contact" id="contact">
            {!open && (
                <button className="contact-toggle" onClick={() => setOpen(true)}>
                    Contact Me
                </button>
            )}

            {open && (
                <form ref={form} onSubmit={sendEmail} className="contact-form">
                    <input type="text" name="user_name" placeholder="Your Name" required />
                    <input type="email" name="user_email" placeholder="Your Email" required />
                    <textarea name="message" placeholder="Your Message" required></textarea>

                    <div className="contact-actions">
                        <button type="submit">Send Message</button>
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={() => setOpen(false)}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            )}
        </section>
    )
}

export default Contact
