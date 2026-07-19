import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 shadow">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          🏟 StadiumGPT
        </Link>

        <div className="flex gap-6">
          <Link to="/">Home</Link>
          <Link to="/chat">Chat</Link>
          <Link to="/crowd">Crowd</Link>
          <Link to="/navigation">Navigation</Link>
          <Link to="/food">Food</Link>
          <Link to="/emergency">Emergency</Link>
          <Link to="/schedule">Schedule</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;