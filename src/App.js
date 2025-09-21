import React from "react";
import "./App.css";
import Header from "./component/header/header";

import sam from "./component/images/sam.svg";
import cyn from "./component/images/cyn.svg";
import eli from "./component/images/eli.svg";

function App() {
  return (
    <div className="team-wrapper">
      <h2>Meet The Team</h2>
      <div className="team-list">
        <Header image={sam} name="Samuel K. Ujunwa" role="Team Lead" />
        <Header image={cyn} name="Cynthia C. Onyilimba" role="Operations & Design Lead" />
        <Header image={eli} name="Franklin Anozie" role="Co-founder" />
      </div>
    </div>
  );
}

export default App;