import { useState } from 'react'


const Mainpage =() => {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className="main">
      <div className="nav">
        <ul className="navbar">
          <li className="home"><a href="#">Home</a></li>
          <li className="about"><a href="#">About</a></li>
          <li className="contact"><a href="#">Contact</a></li>
          <li className="search"><a href="#">Search</a></li>
          <li className="course"><a href="#">Course</a></li>
        </ul>
      </div>
    </div>

    
    </>
  );
};

export default Mainpage;