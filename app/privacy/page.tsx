export const metadata = { title: "Privacy | Jivaka" };
export default function Page() {
  return (
    <main className="copy">
      <small>Privacy</small>
      <h1>Use fictional information.</h1>
      <p>
        Local login codes appear in the API terminal. They do not verify phone
        ownership. The database stores a phone hash and encrypted record. The
        key is on the same machine. Sign out before leaving a shared screen.
        Saved records persist after logout. Unsaved edits are lost when you
        leave the workspace.
      </p>
      <a className="pill" href="/">
        Return home
      </a>
    </main>
  );
}
