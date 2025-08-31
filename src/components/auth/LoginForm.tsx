export default function LoginForm() {
  return (
    <form className="space-y-5">
      <div>
        <label className="block text-gray-300 mb-1" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all"
          placeholder="you@example.com"
          required
        />
      </div>
      <div>
        <label className="block text-gray-300 mb-1" htmlFor="password">
          Password
        </label>
        <input
          id="password"
          type="password"
          className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all"
          placeholder="••••••••"
          required
        />
      </div>
      <button
        type="submit"
        className="w-full py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold hover:from-cyan-600 hover:to-purple-600 transition-all"
      >
        Sign In
      </button>
    </form>
  );
}
