function ProfessionalDetails({
  objective,
  setObjective,
  skills,
  setSkills,
  projects,
  setProjects,
  experience,
  setExperience,
  certifications,
  setCertifications,
}) {
  return (
    <div className="section">

      <h2>💼 Professional Details</h2>

      <h3>Career Objective</h3>
      <textarea
        rows="4"
        placeholder="Write your career objective..."
        value={objective}
        onChange={(e) => setObjective(e.target.value)}
      ></textarea>

      <h3>Technical Skills</h3>
      <textarea
        rows="4"
        placeholder="Java, Spring Boot, React, MySQL..."
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
      ></textarea>

      <h3>Projects</h3>
      <textarea
        rows="6"
        placeholder="Enter one project per line..."
       value={projects}
       onChange={(e) => setProjects(e.target.value)}
      ></textarea>

      <h3>Experience</h3>
      <textarea
        rows="5"
        placeholder="Internships / Work Experience"
        value={experience}
        onChange={(e) => setExperience(e.target.value)}
      ></textarea>

      <h3>Certifications</h3>
      <textarea
        rows="4"
        placeholder="AWS, Azure, Coursera..."
        value={certifications}
        onChange={(e) => setCertifications(e.target.value)}
      ></textarea>

    </div>
  );
}

export default ProfessionalDetails;