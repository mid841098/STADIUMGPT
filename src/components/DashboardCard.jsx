import { Link } from "react-router-dom";

function DashboardCard({
  icon,
  title,
  description,
  link,
}) {
  return (
    <Link
      to={link}
      className="bg-white rounded-xl shadow-lg p-6 hover:scale-105 transition-all duration-300 border"
    >
      <div className="text-5xl mb-4">
        {icon}
      </div>

      <h2 className="text-2xl font-bold">
        {title}
      </h2>

      <p className="text-gray-600 mt-2">
        {description}
      </p>
    </Link>
  );
}

export default DashboardCard;