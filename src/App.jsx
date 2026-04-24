import React from "react";
import PlayersList from "./component/PlayersList";
import "bootstrap/dist/css/bootstrap.min.css";

const App = () => {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>FIFA Players</h1>
      <PlayersList />
    </div>
  );
};

export default App;