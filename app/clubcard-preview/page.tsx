import ClubCard from "../components/ClubCard";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-6 py-16 font-sans">
      {/* temporary: ClubCard preview */}
      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
        <ClubCard clubId="1" />
        <ClubCard
          clubId="2"
          name="Robotics Club"
          role="Treasurer"
          description="We design, build, and compete with robots throughout the school year."
        />
      </div>
    </main>
  );
}
