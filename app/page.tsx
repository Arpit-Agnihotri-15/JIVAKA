import Explorer from "./Explorer";
export default function Home() {
  return (
    <main>
      <div className="hero wrap">
        <div>
          <small>Family health vault</small>
          <h1>
            Health details,
            <br />
            <em>close at hand.</em>
          </h1>
          <p>
            Keep medicines, allergies and emergency contacts together. Turn the
            essentials into a personal health passport you can review at a
            glance.
          </p>
          <div className="actions">
            <a className="pill" href="/login">
              Explore the vault →
            </a>
            <a href="#features">How it works ↓</a>
          </div>
          <p className="note">Local preview · Use fictional details only</p>
        </div>
        <div className="scene">
          <svg
            viewBox="0 0 500 500"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <circle cx="365" cy="110" r="65" fill="#ffca79" />
            <path fill="#aacabc" d="M0 210 Q98 85 272 196 T500 160V500H0" />
            <path fill="#589788" d="M0 315 Q180 350 325 218 T500 202V500H0" />
            <path fill="#195957" d="M0 245 Q120 265 215 354 T500 290V500H0" />
            <path fill="#093e40" d="M0 450 Q180 325 315 399 T500 350V500H0" />
            <path
              stroke="#185451"
              strokeWidth="3"
              fill="none"
              d="M65 96q12 -2 18 8q4 -11 16 -12 M100 68q8 0 12 6q4 -8 11 -8"
            />
          </svg>
          <Explorer />
        </div>
      </div>
      <section id="features">
        <div className="wrap">
          <small>How it works</small>
          <h2>From scattered notes to one clear summary.</h2>
          <div className="steps">
            {[
              [
                "Build your record",
                "Add a name, medicines, allergies and a person to contact in an emergency.",
              ],
              [
                "Keep private notes",
                "Record policy details and subscriptions separately from your passport. Leave out passwords and PINs.",
              ],
              [
                "Review your passport",
                "Check the essentials in a compact view. Only the signed-in owner can see it.",
              ],
            ].map(([title, copy], i) => (
              <article key={title}>
                <small>0{i + 1}</small>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap questions" id="help">
        <div>
          <small>Quick answers</small>
          <h2>Before you start</h2>
        </div>
        <div>
          {[
            [
              "Can I try Jivaka without signing in?",
              "Switch between Passport, Vault and Checklist in the sample above. These examples never enter your account.",
            ],
            [
              "What goes on my passport?",
              "Your name, allergies, medicines, conditions and emergency contact. Insurance and subscription notes stay in your vault.",
            ],
            [
              "Can I take a copy to an appointment?",
              "Open Passport after signing in and select Print passport. Your browser can save a PDF. Printed and downloaded copies are outside the encrypted vault.",
            ],
            [
              "Can I use my real details?",
              "Use fictional information only. This local preview shows login codes in the API terminal and keeps the encryption key on this computer.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
