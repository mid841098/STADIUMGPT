function FeatureCard({ title, description, emoji }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition duration-300">
      <div className="text-4xl">{emoji}</div>

      <h2 className="text-xl font-bold mt-4">{title}</h2>

      <p className="text-gray-600 mt-2">{description}</p>
    </div>
  );
}

export default FeatureCard;