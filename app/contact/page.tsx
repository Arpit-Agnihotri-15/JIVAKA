export const metadata = { title: "Contact | Jivaka" };
export default function Page() {
  return (
    <main className="copy">
      <small>Contact</small>
      <h1>Talk to the project team.</h1>
      <p>
        Report bugs or suggest improvements through GitHub. Include the page,
        browser and steps to reproduce. Issues are public. Never post personal
        information, health details or login codes. This channel cannot provide
        medical or emergency support.
      </p>
      <a
        className="pill"
        href="https://github.com/Arpit-Agnihotri-15/JIVAKA/issues/new"
      >
        Open a GitHub issue ↗
      </a>
    </main>
  );
}
