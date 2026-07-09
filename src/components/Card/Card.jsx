import "./Card.css";

// Wrapper component that uses the children prop.
// TeamMember gets rendered INSIDE Card via {children}.
function Card({ title, children }) {
  return (
    <div className="card">
      <h3 className="card-title">{title}</h3>
      {children}
    </div>
  );
}

export default Card;
