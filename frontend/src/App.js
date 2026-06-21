
import React, {useEffect, useState} from 'react';

function App() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/projects')
      .then(res => res.json())
      .then(data => setProjects(data));
  }, []);

  return (
    <div className="container">
      <h1>My Portfolio</h1>
      <p>BTech CSE Student | Full Stack Developer</p>
      <h2>Projects</h2>
      {projects.map(p => (
        <div key={p.id} className="card">
          <h3>{p.title}</h3>
          <p>{p.description}</p>
        </div>
      ))}
    </div>
  );
}
export default App;
