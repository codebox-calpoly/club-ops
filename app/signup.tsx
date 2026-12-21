export default function Signup() {
  return (
    <div className="mx-auto mt-16 max-w-md rounded-lg border p-6">
      <h1 className="text-2xl font-bold">Sign up</h1>

      <form>
        <p className="mb-4">Enter your email and password.</p>

        <label htmlFor="email">Email Address</label>
        <input
          className="mt-1 block w-full rounded border p-2"
          id="email"
          name="email"
          type="email"
          placeholder="yourname@example.com"
          required
        />

        <label htmlFor="password" className="mt-4 block">
          Password
        </label>
        <input
          className="mt-1 block w-full rounded border p-2"
          id="password"
          name="password"
          type="password"
          placeholder="Enter a password"
          required
        />

        <button
          className="mt-4 rounded bg-green-600 px-4 py-2 text-white"
          type="button"
        >
          Sign up
        </button>
      </form>
    </div>
  );
}
