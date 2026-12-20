import Link from "next/link";

// types
type ClubCardProps = {
  /* used to build the link to the club-specific page (page not built yet). */
  clubId: string;
  name?: string;
  description?: string;
  /* logged-in user's role in this club, e.g. "President", "Member". */
  role?: string;
  /* URL for the club's icon. */
  iconUrl?: string;
};

// placeholder defaults
const PLACEHOLDER = {
  name: "Club Name",
  description: "A short description of the club will go here.",
  role: "Member",
};

// component
export default function ClubCard({
  clubId,
  name = PLACEHOLDER.name,
  description = PLACEHOLDER.description,
  role = PLACEHOLDER.role,
  iconUrl,
}: ClubCardProps) {
  return (
    <Link
      href={`/clubs/${clubId}`}
      className="flex flex-col gap-3 rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition hover:border-zinc-400 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600"
    >
      {/* Header: icon, name, role */}
      <div className="flex items-center gap-3">
        {iconUrl ? (
          // eslint-disable-next-line @next/next/no-img-element -- placeholder until icon storage is decided
          <img
            src={iconUrl}
            alt={`${name} icon`}
            className="h-12 w-12 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-200 text-lg font-semibold text-zinc-600 dark:bg-zinc-700 dark:text-zinc-200">
            {name.charAt(0).toUpperCase()}
          </div>
        )}

        <div className="flex flex-col">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            {name}
          </h3>
          <span className="w-fit rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
            {role}
          </span>
        </div>
      </div>

      {/* Body: description */}
      <p className="line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
        {description}
      </p>
    </Link>
  );
}
