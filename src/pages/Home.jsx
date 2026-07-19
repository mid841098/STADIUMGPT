import DashboardCard from "../components/DashboardCard";

function Home() {
  const cards = [
    {
      icon: "🤖",
      title: "AI Assistant",
      description: "Ask stadium-related questions.",
      link: "/chat",
    },
    {
      icon: "👥",
      title: "Crowd Monitor",
      description: "View crowd density.",
      link: "/crowd",
    },
    {
      icon: "🗺️",
      title: "Navigation",
      description: "Find gates and facilities.",
      link: "/navigation",
    },
    {
      icon: "🚑",
      title: "Emergency",
      description: "Emergency assistance.",
      link: "/emergency",
    },
    {
      icon: "🍔",
      title: "Food Finder",
      description: "Locate food courts.",
      link: "/food",
    },
    {
      icon: "📅",
      title: "Match Schedule",
      description: "Today's matches.",
      link: "/schedule",
    },
  ];

  return (
    <div className="p-8">
      <h1 className="text-5xl font-bold mb-3">
        🏟 StadiumGPT
      </h1>

      <p className="text-gray-600 mb-8">
        AI-powered Smart Stadium Assistant
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <DashboardCard
            key={index}
            {...card}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;