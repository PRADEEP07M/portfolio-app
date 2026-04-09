import "./App.css";

function App() {
  const siteProps = {
    name: "Pradeep M",
    title: "Software Developer",
  };

  return (
    <div className="hero">

      {/* Navbar */}
      <nav className="navbar">
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Portfolio</li>
          <li>Contact</li>
        </ul>
      </nav>

      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1629904853893-c2c8981a1dc5?w=1600"
        alt="background"
        className="bg"
      />

      {/* Content */}
      <div className="content">
        <h1>
          {siteProps.name.split(" ")[0]} <br />
          {siteProps.name.split(" ")[1]}
        </h1>
        <p>{siteProps.title}</p>
      </div>

      {/* Arrow */}
      <div className="arrow">↓</div>

    </div>
  );
}

export default App;