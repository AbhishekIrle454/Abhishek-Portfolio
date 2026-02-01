import { useState } from 'react'
import './Navbar.css'

function Navbar() {
    const [open, setOpen] = useState(false)

    return (
        <nav className="navbar">
            <div className="logo">Abhishek Irle</div>

            <div
                className={`hamburger ${open ? 'active' : ''}`}
                onClick={() => setOpen(!open)}
            >
                <span></span>
                <span></span>
                <span></span>
            </div>

            <ul className={`nav-links ${open ? 'open' : ''}`}>
                <li><a onClick={() => setOpen(false)} href="#home">Home</a></li>
                <li><a onClick={() => setOpen(false)} href="#about">About</a></li>
                <li><a onClick={() => setOpen(false)} href="#skills">Skills</a></li>
                <li><a onClick={() => setOpen(false)} href="#projects">Projects</a></li>
                <li><a onClick={() => setOpen(false)} href="#contact">Contact</a></li>
            </ul>
        </nav>
    )
}

export default Navbar
