import { useState } from "react";
import profilePhoto from "../assets/profile-photo.png";
import Avatar from "./Avatar";
import SkillTags from "./SkillTags";
import SocialLinks from "./SocialLinks";

const PERSON = {
  name: "Mehwish Hakeemullah Khan",
  title: "Full Stack Web Developer",
  bio: "Passionate about crafting modern, responsive and user-friendly web applications — from pixel-perfect interfaces to scalable backend systems.",
  skills: ["React", "Node.js", "MongoDB", "UI/UX"],
};

const PROJECTS = [
  {
    name: "School Management System",
    description:
      "A complete school management application for managing students, teachers and records.",
    technologies: "Node.js, Express.js, PostgreSQL, EJS",
  },
  {
    name: "Clinic Appointment System",
    description:
      "A role-based appointment booking system for patients, doctors, assistants and administrators.",
    technologies: "Node.js, Express.js, MongoDB, EJS",
  },
  {
    name: "AI Law Chatbot",
    description:
      "An AI-powered chatbot designed to answer law-related questions through a modern web interface.",
    technologies: "Next.js, NestJS, n8n, AI",
  },
  {
    name: "Cosmetics Website",
    description:
      "A modern and responsive cosmetics website with a premium UI/UX focused on product presentation.",
    technologies: "HTML, CSS, JavaScript, UI/UX",
  },
];

function ProfileCard() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="mt-[7%] relative w-full max-w-sm [perspective:1200px]">
      
      {/* Glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-accent/50 via-purple-400/30 to-gold/40 blur-2xl"
      />

      {/* Flip Container */}
      <div
        className={`relative min-h-[550px] w-full transition-transform duration-700 [transform-style:preserve-3d] ${
          isFlipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >

        {/* ================= FRONT ================= */}
        <div className="absolute inset-0 [backface-visibility:hidden]">
          
          <div className="relative h-full rounded-[2rem] border border-white/50 bg-white/70 px-7 pb-8 pt-16 shadow-2xl shadow-ink/20 backdrop-blur-2xl sm:px-8">

            {/* Avatar */}
            <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
              <Avatar
                src={profilePhoto}
                alt={`Portrait of ${PERSON.name}`}
              />
            </div>

            <div className="text-center">

              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                Available for Freelance Work
              </p>

              <h1 className="mt-2 font-display text-2xl font-bold text-ink">
                {PERSON.name}
              </h1>

              <p className="mt-1 font-body text-sm font-medium text-accent-dark/90">
                {PERSON.title}
              </p>

              <p className="mt-4 font-body text-sm leading-relaxed text-ink/70">
                {PERSON.bio}
              </p>

              <SkillTags tags={PERSON.skills} />

              <div className="my-6 h-px w-full bg-gradient-to-r from-transparent via-ink/10 to-transparent" />

              <SocialLinks />

              {/* Details Button */}
              <button
                onClick={() => setIsFlipped(true)}
                className="mt-6 w-full rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                View Details →
              </button>

            </div>
          </div>
        </div>


        {/* ================= BACK ================= */}
        <div className="absolute inset-0 [transform:rotateY(180deg)] [backface-visibility:hidden]">

          <div className="h-full overflow-y-auto rounded-[2rem] border border-white/50 bg-white/90 px-6 py-7 shadow-2xl backdrop-blur-2xl">

            <div className="text-center">

              <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                About Me
              </p>

              <h2 className="mt-2 text-2xl font-bold text-ink">
                {PERSON.name}
              </h2>

              <p className="mt-1 text-sm font-medium text-accent-dark">
                {PERSON.title}
              </p>

            </div>


            {/* About */}
            <div className="mt-5">
              <h3 className="text-sm font-bold text-ink">
                About
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-ink/70">
                I am a web development learner and Full Stack Web Developer
                focused on building responsive, modern and user-friendly
                applications.
              </p>
            </div>


            {/* Education */}
            <div className="mt-5">
              <h3 className="text-sm font-bold text-ink">
                Education
              </h3>

              <ul className="mt-2 space-y-1 text-xs text-ink/70">
                <li>• Web Development — IMSciences University</li>
                <li>• LLB — University of Peshawar</li>
                <li>• MA Political Science — University of Peshawar</li>
              </ul>
            </div>


            {/* Projects */}
            <div className="mt-5">

              <h3 className="text-sm font-bold text-ink">
                My Projects
              </h3>

              <div className="mt-3 space-y-3">

                {PROJECTS.map((project) => (
                  <div
                    key={project.name}
                    className="rounded-xl border border-ink/10 bg-white/70 p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                  >

                    <h4 className="text-xs font-bold text-accent-dark">
                      {project.name}
                    </h4>

                    <p className="mt-1 text-[11px] leading-relaxed text-ink/70">
                      {project.description}
                    </p>

                    <p className="mt-1 text-[10px] font-medium text-ink/50">
                      {project.technologies}
                    </p>

                  </div>
                ))}

              </div>
            </div>


            {/* Back Button */}
            <button
              onClick={() => setIsFlipped(false)}
              className="mt-6 w-full rounded-xl border border-ink/20 bg-white px-5 py-3 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              ← Back to Profile
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}

export default ProfileCard;
