function Education({
  collegeName,
  setCollegeName,
  degree,
  setDegree,
  branch,
  setBranch,
  graduationYear,
  setGraduationYear,
  cgpa,
  setCgpa,
}) {
  return (
    <div className="section">
      <h2>🎓 Education</h2>

      <input
        type="text"
        placeholder="College Name"
        value={collegeName}
        onChange={(e) => setCollegeName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Degree"
        value={degree}
        onChange={(e) => setDegree(e.target.value)}
      />

      <input
        type="text"
        placeholder="Branch"
        value={branch}
        onChange={(e) => setBranch(e.target.value)}
      />

      <input
        type="text"
        placeholder="Graduation Year"
        value={graduationYear}
        onChange={(e) => setGraduationYear(e.target.value)}
      />

      <input
        type="number"
        step="0.01"
        placeholder="CGPA"
        value={cgpa}
        onChange={(e) => setCgpa(e.target.value)}
      />
    </div>
  );
}

export default Education;