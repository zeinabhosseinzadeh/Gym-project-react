import { Link } from "react-router-dom";

const team = [
  { id: 1, name: "Alex Johnson", role: "Bodybuilding Coach", img: "/src/assets/images/trainer1.jpg" },
  { id: 2, name: "Emma Smith", role: "Yoga Instructor", img: "/src/assets/images/trainer2.jpg" },
  { id: 3, name: "Michael Lee", role: "CrossFit Trainer", img: "/src/assets/images/trainer3.jpg" },
];

export default function TeamSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-100 via-white to-gray-200 text-center shadow-inner">
      <h2 className="text-3xl md:text-4xl font-bold mb-10">Our Trainers</h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {team.map((t) => (
          <div
            key={t.id}
            className="bg-white rounded-2xl shadow-lg p-6 hover:-translate-y-2 transition transform hover:shadow-2xl"
          >
            <img
              src={t.img}
              alt={t.name}
              className="w-28 h-28 rounded-full mx-auto mb-4 object-cover shadow-md border-4 border-yellow-400"
            />
            <h3 className="text-xl font-bold">{t.name}</h3>
            <p className="text-gray-600">{t.role}</p>
          </div>
        ))}
      </div>

      <Link
        to="/team"
        className="mt-10 inline-block px-8 py-3 bg-yellow-400 text-black font-bold rounded-full hover:bg-yellow-500 transition shadow-lg"
      >
        Meet the Full Team
      </Link>
    </section>
  );
}