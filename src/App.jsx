import team from "./data/team";
import Section from "./components/Section/Section";
import Card from "./components/Card/Card";
import TeamMember from "./components/TeamMember/TeamMember";
import "./App.css";

function App() {
  // Defined once here in App.jsx, then drilled down through
  // Section -> Card -> TeamMember -> Follow button (2+ layers).
  const handleFollow = (name) => {
    console.log(`${name} has been followed!`);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Team Profile Directory</h1>
        <p>Meet the people building great products together.</p>
      </header>

      <Section title="Engineering & Product Team">
        {team.map((member) => (
          <Card key={member.id} title={member.role}>
            <TeamMember
              name={member.name}
              role={member.role}
              age={member.age}
              isAdmin={member.isAdmin}
              skills={member.skills}
              address={member.address}
              onFollow={handleFollow}
            />
          </Card>
        ))}
      </Section>
    </div>
  );
}

export default App;
