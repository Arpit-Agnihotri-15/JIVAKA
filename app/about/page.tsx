export const metadata = { title: "About | Jivaka" };
export default function Page() {
  return (
    <main className="copy">
      <small>About</small>
      <h1>Less searching when time matters.</h1>
      <p>
        A prescription in a drawer. A policy in an inbox. Jivaka helps families
        in India organise these details before they need them. Try a fictional
        profile, save a record and preview a health passport. Family sharing and
        emergency access are still in development.
      </p>
      <a className="pill" href="/privacy">
        How we handle information
      </a>
    </main>
  );
}
