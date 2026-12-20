type Club = {
  clubId: string;
  name: string;
  description: string;
  role: string;
};

// Example data until the dashboard is connected to a club service.
const clubs: Club[] = [
  {
    clubId: "coding-club",
    name: "Coding Club",
    description: "Build projects and learn alongside other developers.",
    role: "Member",
  },
  {
    clubId: "outdoor-adventures",
    name: "Outdoor Adventures",
    description: "Explore the outdoors with the campus community.",
    role: "Officer",
  },
  {
    clubId: "design-collective",
    name: "Design Collective",
    description: "Share ideas and practice design together.",
    role: "Member",
  },
];

// Temporary card using the planned ClubCard props; replace when it is merged.
function ClubCard({ name, description, role }: Club) {
  return (
    <article className="h-full rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start gap-4">
        <div aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-lg font-semibold text-emerald-800">
          {name.charAt(0)}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{name}</h3>
          <p className="mt-1 text-sm font-medium text-emerald-700">{role}</p>
        </div>
      </div>
      <p className="mt-5 text-sm leading-6 text-slate-600">{description}</p>
    </article>
  );
}

export default function Dashboard() {
  return (
    <div className="min-h-screen flex-1 bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-5 sm:px-8">
          <p className="text-lg font-bold tracking-tight text-emerald-800">Club Ops</p>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-10 sm:px-8 sm:py-14">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Dashboard</h1>
        <p className="mt-3 text-slate-600">Your clubs, all in one place.</p>

        <section aria-labelledby="clubs-heading" className="mt-10">
          <div className="mb-5">
            <h2 id="clubs-heading" className="text-xl font-semibold">Your clubs</h2>
            <p className="mt-1 text-sm text-slate-600">Here are the clubs you belong to.</p>
          </div>
          {clubs.length > 0 ? (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {clubs.map((club) => (
                <li key={club.clubId}>
                  <ClubCard {...club} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-600">
              You haven&apos;t joined any clubs yet.
            </p>
          )}
        </section>
      </main>
    </div>
  );
}
