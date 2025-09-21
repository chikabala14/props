import React from "react";

function Header(props) {
  return (
    <div className="team-member">
      <img src={props.image} alt={props.name} className="profile-pic" />
      <h3>{props.name}</h3>
      <p>{props.role}</p>
    </div>
  );
}

export default Header;