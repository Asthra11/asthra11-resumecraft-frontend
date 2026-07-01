function SocialLinks({
  github,
  setGithub,
  linkedin,
  setLinkedin,
}) {
  return (
    <div className="section">

      <h2>🔗 Professional Links</h2>

      <input
        type="url"
        placeholder="GitHub Profile URL"
        value={github}
        onChange={(e) => setGithub(e.target.value)}
      />

      <input
        type="url"
        placeholder="LinkedIn Profile URL"
        value={linkedin}
        onChange={(e) => setLinkedin(e.target.value)}
      />

    </div>
  );
}

export default SocialLinks;