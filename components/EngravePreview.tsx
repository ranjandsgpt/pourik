"use client";

import { useState } from "react";

// Lets a visitor see a name in engraving style. Preview only, no order.
export default function EngravePreview() {
  const [name, setName] = useState("Aria");
  return (
    <div>
      <label htmlFor="engrave-name" className="block text-sm text-white/75">
        Try a name
      </label>
      <div className="mt-1.5 flex flex-wrap items-center gap-3">
        <input
          id="engrave-name"
          type="text"
          maxLength={14}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="min-h-12 min-w-0 flex-1 basis-44 rounded-xl border border-white/20 bg-white/5 px-3.5 text-base text-white outline-none focus:border-brand"
        />
        <div
          aria-live="polite"
          className="flex min-h-12 flex-1 basis-40 items-center justify-center rounded-xl bg-white/5 font-display text-2xl font-semibold italic text-brand"
        >
          {name}
        </div>
      </div>
    </div>
  );
}
