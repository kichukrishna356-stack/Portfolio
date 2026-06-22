
import { useState } from "react";
import profile from "./assets/portfolio image.jpg";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const message = e.target.message.value;

    alert(
      `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
    );
  };

  return (
    <div className="min-h-screen bg-[#4d4666] p-4 md:p-8">

      {/* NAVBAR */}
      <nav className="bg-white/20 backdrop-blur-md rounded-3xl p-4 mb-6 text-white">

        <div className="flex justify-between items-center">

          <h1 className="text-2xl font-bold">
            Krishna Manoj
          </h1>

          <button
            className="md:hidden text-3xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>

          <ul className="hidden md:flex gap-8">
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

        </div>

        {menuOpen && (
          <ul className="flex flex-col mt-4 gap-3 md:hidden">
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        )}

      </nav>

      {/* BENTO GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* IMAGE CARD */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-xl hover:scale-105 transition-all duration-300">
          <img
            src={profile}
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>

        {/* HERO CARD */}
        <div className="bg-[#cdb7ff] rounded-3xl p-8 flex flex-col justify-center shadow-xl">

          <h1 className="text-6xl md:text-8xl font-bold text-white">
            Portfolio
          </h1>

          <p className="mt-4 text-xl">
            Cyber Forensics Student
          </p>

          <p className="mt-2">
            Digital Investigator • Security Enthusiast
          </p>

        </div>

        {/* ABOUT */}
        <div
          id="about"
          className="bg-white rounded-3xl p-8 shadow-xl hover:-translate-y-2 transition-all duration-300"
        >
          <h2 className="text-3xl font-bold mb-4">
            About Me
          </h2>

          <p>
            I am a Cyber Forensics student passionate about
            cybersecurity, ethical hacking, digital investigations,
            malware analysis and technology.
          </p>
        </div>

        {/* SKILLS */}
        <div
          id="skills"
          className="bg-[#ffe9dd] rounded-3xl p-8 shadow-xl"
        >

          <h2 className="text-3xl font-bold mb-4">
            Skills
          </h2>

          <div className="space-y-3">

            <div className="bg-white p-4 rounded-xl hover:scale-105 transition-all">
              Cyber Forensics
            </div>

            <div className="bg-white p-4 rounded-xl hover:scale-105 transition-all">
              Network Security
            </div>

            <div className="bg-white p-4 rounded-xl hover:scale-105 transition-all">
              Programming
            </div>

          </div>

        </div>

        {/* PROJECTS */}
        <div
          id="projects"
          className="bg-[#d9c8ff] rounded-3xl p-8 shadow-xl"
        >

          <h2 className="text-3xl font-bold mb-4">
            Projects
          </h2>

          <div className="space-y-3">

            <div className="bg-white p-4 rounded-xl hover:scale-105 transition-all">
              Digital Forensics Case Study
            </div>

            <div className="bg-white p-4 rounded-xl hover:scale-105 transition-all">
              Malware Investigation
            </div>

            <div className="bg-white p-4 rounded-xl hover:scale-105 transition-all">
              Network Security Analysis
            </div>

          </div>

        </div>

        {/* CONTACT */}
        <div
          id="contact"
          className="bg-white rounded-3xl p-8 shadow-xl"
        >

          <h2 className="text-3xl font-bold mb-4">
            Contact Me
          </h2>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
          >

            <input
              name="name"
              type="text"
              placeholder="Name"
              className="p-3 rounded-xl border"
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Email"
              className="p-3 rounded-xl border"
              required
            />

            <textarea
              name="message"
              rows="4"
              placeholder="Message"
              className="p-3 rounded-xl border"
              required
            />

            <button
              type="submit"
              className="bg-black text-white p-3 rounded-xl hover:scale-105 transition-all"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}