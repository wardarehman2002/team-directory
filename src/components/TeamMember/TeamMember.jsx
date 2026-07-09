import SkillBadge from "../SkillBadge/SkillBadge";
import "./TeamMember.css";

// Receives all member details as props (string, number, boolean, array,
// object, function) and displays them. onFollow is drilled down from App.
function TeamMember({ name, role, age, isAdmin, skills, address, onFollow }) {
  return (
    <>
      <div className="member-header">
        <h4 className="member-name">{name}</h4>
        {isAdmin && <span className="admin-badge">Admin</span>}
      </div>

      <p className="member-role">{role}</p>

      <p className="member-meta">
        Age: {age} • {address.city}, {address.country}
      </p>

      <div className="skills-list">
        {skills.map((skill) => (
          <SkillBadge key={skill} skill={skill} />
        ))}
      </div>

      <button className="follow-btn" onClick={() => onFollow(name)}>
        Follow
      </button>
    </>
  );
}

export default TeamMember;
