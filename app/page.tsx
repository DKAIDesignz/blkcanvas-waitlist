export default function Page() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="max-w-xl text-center px-6">
        <h1 className="text-4xl font-bold tracking-wide">
          BLKCANVAS Waiting List
        </h1>
        <p className="mt-4 text-lg text-gray-300">
          Be the first to join the visual community built for us.
        </p>
        <form className="mt-8 flex flex-col gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-3 rounded-md bg-zinc-900 border border-zinc-700 focus:outline-none focus:border-yellow-400"
          />
          <button
            type="submit"
            className="w-full py-3 rounded-md bg-yellow-400 text-black font-semibold tracking-wide"
          >
            Join the Waiting List
          </button>
        </form>
      </div>
    </main>
  );
}
