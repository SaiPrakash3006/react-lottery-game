import "./Member.css";
export function Member(props) {
  const memberName = props.name;
  const memberCity = props.city;
  return (
    <>
      <div className="member-card">
        <h2>{memberName}</h2>
        <p className="member-city">{memberCity}</p>
      </div>
    </>
  );
}
