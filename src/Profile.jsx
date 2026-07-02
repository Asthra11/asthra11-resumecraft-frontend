import { useState, useEffect } from "react";
import axios from "axios";

import "./Profile.css";
import PersonalInformation from "./components/PersonalInformation";
import Education from "./components/Education";
import ProfessionalDetails from "./components/ProfessionalDetails";
import SocialLinks from "./components/SocialLinks";

function Profile() {
  const [fullName, setFullName] = useState("");
const [email, setEmail] = useState("");
const [phone, setPhone] = useState("");
const [address, setAddress] = useState("");

const [objective, setObjective] = useState("");

const [collegeName, setCollegeName] = useState("");
const [degree, setDegree] = useState("");
const [branch, setBranch] = useState("");
const [graduationYear, setGraduationYear] = useState("");
const [cgpa, setCgpa] = useState("");

const [skills, setSkills] = useState("");
const [projects, setProjects] = useState("");
const [experience, setExperience] = useState("");
const [certifications, setCertifications] = useState("");

const [github, setGithub] = useState("");
const [linkedin, setLinkedin] = useState("");

const [profileId, setProfileId] = useState(null);
useEffect(() => {

  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  if (user) {
    setEmail(user.email);
    loadProfile(user.email);
  }

}, []);
const loadProfile = async (email) => {

  try {

    const response = await axios.get(
      `https://asthra11-resumecraft-backend-production.up.railway.app/api/profile/email/${email}`
    );

    const profile = response.data;
    if (!profile) {
  console.log("No profile yet. Opening empty form.");
  return;
}

    setProfileId(profile.id);

    setFullName(profile.fullName || "");
    setEmail(profile.email || "");
    setPhone(profile.phone || "");
    setAddress(profile.address || "");

    setObjective(profile.objective || "");

    setCollegeName(profile.collegeName || "");
    setDegree(profile.degree || "");
    setBranch(profile.branch || "");
    setGraduationYear(profile.graduationYear || "");
    setCgpa(profile.cgpa || "");

    setSkills(profile.skills || "");
    setProjects(profile.projects || "");
    setExperience(profile.experience || "");
    setCertifications(profile.certifications || "");

setGithub(profile.github || "");
setLinkedin(profile.linkedin || "");
  } catch (error) {

    console.log("No profile found.");

  }

};

  const createProfile = async () => {
    try {
      let response;

if (profileId) {

  response = await axios.put(
    `https://asthra11-resumecraft-backend-production.up.railway.app/api/profile/${profileId}`,
    {
      fullName,
      email,
      phone,
      address,
      objective,
      collegeName,
      degree,
      branch,
      graduationYear,
      cgpa,
      skills,
      projects,
      experience,
      certifications,
      github,
      linkedin,
    }
  );

} else {

  response = await axios.post(
    "https://asthra11-resumecraft-backend-production.up.railway.app/api/profile/create",
    {
      fullName,
      email,
      phone,
      address,
      objective,
      collegeName,
      degree,
      branch,
      graduationYear,
      cgpa,
      skills,
      projects,
      experience,
      certifications,
      github,
      linkedin,
    }
  );

}

setProfileId(response.data.id);

alert("Profile Saved Successfully!");

} catch (error) {

  console.log("Profile Error:", error);

  if (error.response) {
    console.log("Status:", error.response.status);
    console.log("Data:", error.response.data);
  }

  alert("Profile Creation Failed!");
}

};

const deleteProfile = async () => {

  if (!profileId) {
    alert("No profile found!");
    return;
  }

  try {

    await axios.delete(
      `https://asthra11-resumecraft-backend-production.up.railway.app/api/profile/${profileId}`
    );

    alert("Profile Deleted Successfully!");

    localStorage.removeItem("loggedInUser");

    window.location.reload();

  } catch (error) {

    alert("Delete Failed!");

  }

};

const downloadResume = () => {
    if (!profileId) {
      alert("Please create a profile first!");
      return;
    }

    window.open(
      `https://asthra11-resumecraft-backend-production.up.railway.app/api/profile/resume/${profileId}`,
      "_blank"
    );
  };

  return (
  <div className="page">

    <h1 className="title">ResumeCraft</h1>

    <p className="subtitle">
      Build Professional ATS-Friendly Resume
    </p>

    <div className="main-container">

      <div className="form-container">
        <PersonalInformation
  fullName={fullName}
  setFullName={setFullName}
  email={email}
  setEmail={setEmail}
  phone={phone}
  setPhone={setPhone}
  address={address}
  setAddress={setAddress}
/>

<Education
  collegeName={collegeName}
  setCollegeName={setCollegeName}
  degree={degree}
  setDegree={setDegree}
  branch={branch}
  setBranch={setBranch}
  graduationYear={graduationYear}
  setGraduationYear={setGraduationYear}
  cgpa={cgpa}
  setCgpa={setCgpa}
/>

<ProfessionalDetails
  objective={objective}
  setObjective={setObjective}
  skills={skills}
  setSkills={setSkills}
  projects={projects}
  setProjects={setProjects}
  experience={experience}
  setExperience={setExperience}
  certifications={certifications}
  setCertifications={setCertifications}
/>

<SocialLinks
  github={github}
  setGithub={setGithub}
  linkedin={linkedin}
  setLinkedin={setLinkedin}
/>

<button className="save-btn" onClick={createProfile}>
  Save Profile
</button>

<button className="download-btn" onClick={downloadResume}>
  Download Resume
</button>

<button
  className="delete-btn"
  onClick={deleteProfile}
>
  Delete Profile
</button>

      

      </div>

      <div className="preview-container">
  <div className="resume-paper">

   <h1 className="resume-name">
  {fullName || "YOUR NAME"}
</h1>

<p className="resume-subtitle">
  Professional Resume
</p>

<div className="resume-contact">

  <p>{email}</p>

  <p>{phone}</p>

  <p>{github}</p>

  <p>{linkedin}</p>

</div>
<p className="resume-address">
  {address}
</p>

    {objective && (
  <div className="resume-section">
    <h2>CAREER OBJECTIVE</h2>

    <p>{objective}</p>
  </div>
)}
    {collegeName.trim() && (
  <div className="resume-section">
    <h2>EDUCATION</h2>

    <p><strong>{collegeName}</strong></p>

    <p>
      {degree} {branch && `(${branch.toUpperCase()})`}
    </p>

    {graduationYear && (
      <p>Expected Graduation: {graduationYear}</p>
    )}

    {cgpa && (
      <p>CGPA: {cgpa}</p>
    )}

  </div>
)}

    {skills.trim() && (
  <div className="resume-section">
    <h2>SKILLS</h2>

    <ul>
      {skills
        .split(",")
        .filter(skill => skill.trim() !== "")
        .map((skill, index) => (
          <li key={index}>{skill.trim()}</li>
        ))}
    </ul>
  </div>
)}

    {projects.trim() && (
  <div className="resume-section">
    <h2>PROJECTS</h2>

    <ul>
      {projects
        .split("\n")
        .filter(project => project.trim() !== "")
        .map((project, index) => (
          <li key={index}>{project.trim()}</li>
        ))}
    </ul>
  </div>
)}

    {experience.trim() && (
  <div className="resume-section">
    <h2>EXPERIENCE</h2>

    <p>{experience}</p>
  </div>
)}
  {certifications.trim() && (
  <div className="resume-section">
    <h2>CERTIFICATIONS</h2>

    <ul>
      {certifications
        .split(",")
        .filter(certification => certification.trim() !== "")
        .map((certification, index) => (
          <li key={index}>{certification.trim()}</li>
        ))}
    </ul>
  </div>
)}

  </div>
</div>
</div>
</div>
);
} 

export default Profile;