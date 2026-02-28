export default function Goals() {
  const goals = [
    { name: "Ramadan Coding", progress: 70 },
    { name: "Fitness", progress: 40 },
    { name: "Quran", progress: 60 },
  ];

  return (
    <div className="page max-w-md mx-auto mt-10">
      <div className="card bg-white/70 backdrop-blur-lg p-6 rounded-3xl shadow-lg">
        <h2 className="text-2xl font-bold text-center text-teal-600 mb-4">
          Goals 🎯
        </h2>

        {goals.map((g, i) => (
          <div key={i} className="mb-4">
            <p>{g.name}</p>
            <div className="w-full bg-teal-100 rounded-full h-3">
              <div
                className="h-3 rounded-full bg-linear-to-r from-teal-400 to-cyan-500 transition-all duration-700"
                style={{ width: `${g.progress}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}