"use client";
import { useState } from "react";
const views = [
  {
    label: "Passport",
    title: "Health passport",
    rows: [
      ["Allergies", "Peanuts"],
      ["Medicines", "None listed"],
      ["Contact", "Dev · Brother"],
    ],
  },
  {
    label: "Vault",
    title: "Private vault",
    rows: [
      ["Insurance", "1 policy"],
      ["Subscriptions", "2 accounts"],
      ["On passport", "Neither"],
    ],
  },
  {
    label: "Checklist",
    title: "Profile checklist",
    rows: [
      ["Name", "Complete"],
      ["Allergies", "Complete"],
      ["Conditions", "To review"],
    ],
  },
];
export default function Explorer() {
  const [index, select] = useState(0);
  const view = views[index];
  return (
    <div className="demo">
      <div className="sample" aria-live="polite">
        <small>✚　Jivaka　 /　 Sample</small>
        <h2>{view.title}</h2>
        <b>Amrita Rao</b>
        <dl>
          {view.rows.map(([key, value]) => (
            <div key={key}>
              <dt>{key}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="switcher" role="group" aria-label="Explore sample views">
        {views.map(({ label }, i) => (
          <button
            key={label}
            aria-pressed={index === i}
            onClick={() => select(i)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
