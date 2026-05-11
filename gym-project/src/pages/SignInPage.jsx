export default function SignInPage() {
  return (
    <section className="py-20 bg-gray-900 min-h-screen flex items-center justify-center">
      <div className="bg-black/90 p-10 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-yellow-400 mb-6">Sign In</h2>
        <form className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full p-4 rounded-xl bg-gray-800 text-white border border-gray-700 focus:border-yellow-400 focus:outline-none"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-4 rounded-xl bg-gray-800 text-white border border-gray-700 focus:border-yellow-400 focus:outline-none"
          />
          <button className="w-full bg-yellow-400 text-black py-3 rounded-xl font-semibold hover:bg-yellow-500 transition">
            Sign In
          </button>
        </form>
      </div>
    </section>
  );
}