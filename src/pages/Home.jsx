export default function Home() {
  const today = new Date().toDateString();

  return (
    <div className="page flex justify-center mt-10">
      <div className="card bg-white/70 backdrop-blur-lg p-8 rounded-3xl shadow-lg w-full max-w-md text-center transition">
        <h1 className="text-3xl font-bold text-teal-600 mb-2">
          Welcome 👋
        </h1>
        <p className="text-gray-500">{today}</p>
        <p className="mt-4">Build consistency. Stay focused 🚀</p>
      </div>
    </div>
  );
}