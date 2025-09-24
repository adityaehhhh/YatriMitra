import React from 'react';
import './Home.css';
import { useNavigate } from 'react-router-dom';


export const Home = () => {

   const navigate = useNavigate();

  function clickHandler() {
    
    navigate('/login');
  }
  return (
    <div className="home-container">
      <h1>Welcome to YatraMitra !!</h1>
      <p>We are the leading ticket booking service for India.</p>
      <button onClick={clickHandler}>Get Started</button>
    </div>
  );
}

export default Home;
