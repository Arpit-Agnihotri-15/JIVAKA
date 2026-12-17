"use client";
import { useState, useEffect } from "react";
const fields = {
  name: "Full name",
  allergies: "Allergies",
  medications: "Current medicines",
  conditions: "Medical conditions",
  contact: "Emergency contact and phone",
  insurance: "Insurance policies",
  accounts: "Accounts and subscriptions",
};
type Data = Record<keyof typeof fields, string> & { version: number };
const blank: Data = {
  version: 0,
  name: "",
  allergies: "",
  medications: "",
  conditions: "",
  contact: "",
  insurance: "",
  accounts: "",
};
class SessionExpired extends Error {}
async function api(route: string, body?: unknown) {
  const res = await fetch("/api/" + route, {
    method: body ? (route === "vault" ? "PUT" : "POST") : "GET",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  if (res.status === 401 && route === "vault")
    throw new SessionExpired("Session expired. Sign in again.");
  if (res.status >= 500)
    throw Error(
      "Service unavailable. Check the local API terminal and try again.",
    );
  const data = await res.json();
  if (!res.ok)
    throw Error(
      typeof data.detail === "string"
        ? data.detail
        : "Check the fields and try again.",
    );
  return data;
}
export default function Workspace({ hasSession }: { hasSession: boolean }) {
  const [record, set] = useState(blank),
    [step, go] = useState("Phone"),
    [phone, number] = useState(""),
    [code, pin] = useState(""),
    [msg, say] = useState(""),
    [busy, wait] = useState(false);
  const keys = Object.keys(fields) as (keyof typeof fields)[];
  const missing = keys.filter((k) => !record[k].trim());
  const count = keys.length - missing.length;
  const inside = ["Overview", "Vault", "Passport"].includes(step);
  useEffect(() => {
    if (!hasSession) return;
    let active = true;
    api("vault")
      .then((data) => {
        if (active) {
          set(data ?? blank);
          go("Overview");
        }
      })
      .catch((err) => {
        if (active && !(err instanceof SessionExpired)) say(err.message);
      });
    return () => {
      active = false;
    };
  }, [hasSession]);
  async function run(action: string) {
    wait(true);
    say("");
    try {
      if (action === "Phone") {
        await api("code", { phone });
        go("Code");
      }
      if (action === "Code") {
        await api("login", { phone, code });
        set((await api("vault")) ?? blank);
        pin("");
        go("Overview");
      }
      if (action === "Vault") {
        set(await api("vault", record));
        say("Saved to your vault.");
      }
      if (action === "Exit") {
        await api("logout", {});
        set(blank);
        number("");
        go("Phone");
      }
    } catch (e) {
      if (e instanceof SessionExpired) {
        set(blank);
        pin("");
        go("Phone");
      }
      say(e instanceof Error ? e.message : "Connection failed");
    } finally {
      wait(false);
    }
  }
  return (
    <main className="account">
      <header>
        <strong>✚　JIVAKA</strong>
        {inside ? (
          <button disabled={busy} onClick={() => run("Exit")}>
            Sign out
          </button>
        ) : (
          <span>Family health vault</span>
        )}
      </header>
      <aside>Local development · Use fictional details only</aside>
      {inside && (
        <nav>
          {["Overview", "Vault", "Passport"].map((t) => (
            <button
              key={t}
              aria-pressed={step === t}
              onClick={() => {
                go(t);
                say("");
              }}
            >
              {t}
            </button>
          ))}
        </nav>
      )}
      <section className={step === "Passport" ? "printable" : ""}>
        <small>{inside ? "MY HEALTH" : "PRIVATE ACCESS"}</small>
        <h1>
          {
            {
              Phone: "Log in to Jivaka",
              Code: "Enter your code",
              Overview: "Your workspace",
              Vault: "My vault",
              Passport: "Passport preview",
            }[step]
          }
        </h1>
        {step === "Overview" ? (
          <>
            <p>
              {record.version
                ? "Your vault has a saved record."
                : "Start with a fictional profile to explore your vault."}
            </p>
            <div className="checklist">
              <strong>
                {count} of {keys.length} fields filled
              </strong>
              <progress
                aria-label="Profile completeness"
                value={count}
                max={keys.length}
              />
              <p>
                Includes unsaved edits. Leave unknown or optional fields blank.
              </p>
              {missing.map((k) => (
                <div className="line" key={k}>
                  {fields[k]}
                  <button
                    onClick={() => {
                      go("Vault");
                      requestAnimationFrame(() =>
                        document.getElementById(k)?.focus(),
                      );
                    }}
                  >
                    Add {fields[k].toLowerCase()}
                  </button>
                </div>
              ))}
            </div>
            <button className="primary" onClick={() => go("Vault")}>
              {record.version ? "Open vault" : "Create profile"} →
            </button>
          </>
        ) : step === "Passport" ? (
          <>
            <b>Sample ? Local preview ? Includes unsaved edits</b>
            <p className="instructions">
              Printed copies and PDFs are outside your encrypted vault. Check
              the details before printing.
            </p>
            <button
              disabled={!record.name.trim()}
              onClick={() => window.print()}
            >
              Print passport
            </button>
            {(
              [
                "name",
                "allergies",
                "medications",
                "conditions",
                "contact",
              ] as const
            ).map((k) => (
              <article key={k}>
                <b>{fields[k]}</b>
                <div>{record[k] || "Not provided"}</div>
              </article>
            ))}
          </>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              run(step);
            }}
          >
            {step === "Phone" ? (
              <label>
                Indian mobile number
                <input
                  required
                  type="tel"
                  placeholder="+919876543210"
                  pattern="[+]91[6-9][0-9]{9}"
                  value={phone}
                  onChange={(e) => number(e.target.value)}
                />
              </label>
            ) : step === "Code" ? (
              <>
                <label>
                  Six-digit code from the API terminal
                  <input
                    required
                    inputMode="numeric"
                    pattern="[0-9]{6}"
                    value={code}
                    onChange={(e) => pin(e.target.value)}
                  />
                </label>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => {
                    go("Phone");
                    pin("");
                    say("");
                  }}
                >
                  Back to phone
                </button>
              </>
            ) : (
              <>
                <p>
                  Leave unknown details blank. Never enter passwords or PINs.
                </p>
                {(Object.keys(fields) as (keyof typeof fields)[]).map((k) => (
                  <label key={k}>
                    {fields[k]}
                    <input
                      id={k}
                      required={k === "name"}
                      disabled={busy}
                      maxLength={k === "name" ? 80 : 800}
                      value={record[k]}
                      onChange={(e) => {
                        say("");
                        set({ ...record, [k]: e.target.value });
                      }}
                    />
                  </label>
                ))}
              </>
            )}
            <button className="primary" disabled={busy}>
              {busy
                ? "Working…"
                : inside
                  ? "Save vault"
                  : step === "Phone"
                    ? "Get local code →"
                    : "Sign in →"}
            </button>
          </form>
        )}
        <p role="status">{msg}</p>
      </section>
    </main>
  );
}
