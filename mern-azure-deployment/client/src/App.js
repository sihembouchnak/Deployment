import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    axios.get('/api/users').then(res => setUsers(res.data));
    axios.get('/api/projects').then(res => setProjects(res.data));
  }, []);

  return (
    <div className="App">
      <header className="logo">logo</header>
      <nav className="dashboard-nav">Dashboard</nav>
      
      <div className="profile">
        <img src="/woman1.png" alt="Sihem" className="avatar" />
        <div>
          <h2>Sihem Bouchnak</h2>
          <p>Student</p>
        </div>
        <button>Join the GOMYCODE Community</button>
      </div>

      <div className="community">
        <h3>Community</h3>
        <div className="users-grid">
          {users.slice(1).map((user, i) => ( // Skip first (profile)
            <div key={i} className="user-card">
              <img src={`/${user.avatar}.png`} alt={user.name} />
              <span>{user.name}</span>
            </div>
          ))}
        </div>
        <button>+999</button>
      </div>

      <button className="back-btn">Back To My Project List</button>

      <div className="projects">
        <h3>Cloud Fundamentals & Deployment</h3>
        <div className="project-card">
          <h4>Checkpoint Deployment</h4>
          <span className="status unlocked">Unlocked</span>
          <p>What You're Aiming For<br/>Checkpoint: Hosting a MERN App on Microsoft Azure</p>
        </div>
      </div>
    </div>
  );
}

export default App;
