import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-gray-100 shadow-md p-6">
      <h2 className="text-xl font-bold mb-6">Menu</h2>

      <ul className="space-y-4">
        <li><Link to="/">🏠 Home</Link></li>
        <li><Link to="/chat">🤖 AI Assistant</Link></li>
        <li><Link to="/crowd">👥 Crowd Monitor</Link></li>
        <li><Link to="/navigation">🧭 Navigation</Link></li>
        <li><Link to="/emergency">🚑 Emergency</Link></li>
        <li><Link to="/food">🍔 Food Finder</Link></li>
        <li><Link to="/schedule">⚽ Match Schedule</Link></li>
      </ul>
    </aside>
  );
}

export default Sidebar;