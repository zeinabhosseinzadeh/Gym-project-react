import aboutImg from "../assets/images/about.jpg";
import trainer1 from "../assets/images/trainer1.jpg";
import trainer2 from "../assets/images/trainer2.jpg";
import trainer3 from "../assets/images/trainer3.jpg";

export default function AboutPage() {
  return (
    <div className="bg-gray-50 text-gray-900">
      {/* Header Section */}
      <section className="relative bg-gray-900 text-white py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={aboutImg}
            alt="Gym background"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-transparent" />
        </div>

        <div className="relative container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold drop-shadow-lg">
            About Champion Gym
          </h1>
          <p className="mt-4 text-lg max-w-2xl mx-auto text-gray-200">
            Your journey to{" "}
            <span className="text-yellow-400 font-semibold">strength</span>,
            <span className="text-yellow-400 font-semibold"> health</span> and
            <span className="text-yellow-400 font-semibold">
              {" "}
              confidence
            </span>{" "}
            starts here.
          </p>
        </div>
      </section>

      {/* About Intro */}
      <section className="py-20 container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4 text-gray-900">
            Welcome to Champion Gym
          </h2>
          <p className="text-gray-700 leading-relaxed">
            At{" "}
            <span className="text-yellow-500 font-semibold">Champion Gym</span>,
            we push limits and help you unlock your true potential. Whether
            you're starting your fitness journey or already experienced, our
            world-class trainers and motivating atmosphere ensure you reach your
            goals.
          </p>

          <ul className="mt-6 space-y-3 text-gray-800">
            <li className="flex items-center gap-2">
              <span className="text-yellow-500 font-bold">✔️</span>{" "}
              State-of-the-art equipment
            </li>
            <li className="flex items-center gap-2">
              <span className="text-yellow-500 font-bold">✔️</span> Certified
              professional trainers
            </li>
            <li className="flex items-center gap-2">
              <span className="text-yellow-500 font-bold">✔️</span> Custom
              training programs
            </li>
            <li className="flex items-center gap-2">
              <span className="text-yellow-500 font-bold">✔️</span> Inspiring
              and friendly atmosphere
            </li>
          </ul>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-yellow-300/20 blur-2xl rounded-2xl -z-10" />
          <img
            src={aboutImg}
            alt="About"
            className="w-full h-96 object-cover rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-500"
          />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-yellow-50 via-white to-gray-100 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-yellow-200/20 via-transparent to-transparent"></div>
        <div className="relative container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12 text-gray-900">
            Why Choose Us?
          </h2>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "Expert Trainers",
                text: "Our professional trainers guide you with tailored workouts to achieve your goals.",
              },
              {
                title: "Modern Equipment",
                text: "From strength to cardio, we provide cutting-edge equipment for maximum results.",
              },
              {
                title: "Supportive Community",
                text: "Train with passionate members who motivate and push you forward every day.",
              },
            ].map((card, i) => (
              <div
                key={i}
                className="bg-white/90 p-8 rounded-3xl shadow-lg border border-yellow-100 hover:shadow-2xl transition-transform duration-500 hover:scale-105"
              >
                <h3 className="font-semibold text-xl text-yellow-600">
                  {card.title}
                </h3>
                <p className="mt-3 text-gray-700">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers */}
      <section className="py-20 container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
          Meet Our Trainers
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          {[
            { img: trainer1, name: "John Carter", role: "Strength Coach" },
            { img: trainer2, name: "Emily Smith", role: "Yoga Instructor" },
            {
              img: trainer3,
              name: "Michael Johnson",
              role: "Cardio Specialist",
            },
          ].map((t, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-transform duration-500 hover:scale-105 p-6 text-center"
            >
              <img
                src={t.img}
                alt={t.name}
                className="w-40 h-40 mx-auto object-cover rounded-full border-4 border-yellow-500 shadow-lg"
              />
              <h3 className="mt-4 font-semibold text-lg text-gray-900">
                {t.name}
              </h3>
              <p className="text-gray-600">{t.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Motivational Section */}
      <section className="bg-gray-900 text-center text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-500/10 via-transparent to-transparent" />
        <div className="relative container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-snug">
            “Your body can stand almost anything — <br /> it's your mind you
            have to convince.”
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto text-lg">
            Every champion was once a contender who refused to give up. Push
            your limits, trust the process, and become unstoppable.
          </p>
        </div>
      </section>
    </div>
  );
}
