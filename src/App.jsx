import ComponentA from './components/ComponentA';
import ComponentB from './components/ComponentB';
import ComponentC from './components/ComponentC';
import React, { useState } from "react";


function App() {
    const [userName] = useState(prompt("הכנס את שמך:"));

  return (
    <div>
      <h1>המזכירה האישית של {userName}</h1>
      <ComponentA />
      <ComponentB />
      <ComponentC />
    </div>
  );
}

export default App;
