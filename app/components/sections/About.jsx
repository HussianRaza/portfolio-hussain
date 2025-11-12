// components/sections/About.jsx
import React from "react";
import Section from "../ui/Section";

/**
 * The About Me section, detailing experience and skills.
 */
const AboutSection = () => (
  <Section id="about" title="About Me">
    <div className="lg:flex lg:space-x-12">
      <div className="lg:w-2/3 space-y-6 text-lg text-gray-300">
        <p>
          I started my career coding games in college and quickly transitioned
          my passion for logic into building sophisticated, real-world
          applications. My expertise lies in architecting end-to-end solutions,
          focusing heavily on API design, data optimization, and user
          experience.
        </p>
        <p>
          I thrive in environments where I can switch seamlessly between
          frontend frameworks like React and backend technologies like Node.js
          and PostgreSQL. I have a proven track record of delivering projects
          under tight deadlines while maintaining code quality and robust
          testing practices
        </p>
        <p>
          Currently, I am keen on exploring the potential of AI/ML integration
          in conventional web applications, always looking for ways to enhance
          efficiency and create smarter user features.{" "}
        </p>
      </div>
      <div className="lg:w-1/3 mt-10 lg:mt-0">
        <h3 className="text-2xl font-semibold text-white mb-4">
          My Core Stack
        </h3>
        <ul className="grid grid-cols-2 gap-4 text-gray-300">
          {[
            "JavaScript (ES6+)",
            "React / Next.js",
            "Node.js / Express",
            "Tailwind CSS",
            "MongoDB / Firestore",
            "Git / GitHub",
          ].map((skill) => (
            <li
              key={skill}
              className="flex items-center space-x-2 bg-gray-800 p-3 rounded-lg shadow-md border border-cyan-700/50 hover:bg-gray-700 transition duration-200"
            >
              <span className="text-cyan-400">#</span>
              <span>{skill}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </Section>
);

export default AboutSection;
