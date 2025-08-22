"use client";
import { useState } from "react";
import Image from "next/image";

export default function ContactPage() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [projectType, setProjectType] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || name.length < 2) {
      setStatus("Please provide your name.");
      return;
    }
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setStatus("Please provide a valid email.");
      return;
    }
    if (!projectType) {
      setStatus("Please select a project type.");
      return;
    }
    if (message.length < 5) {
      setStatus("Please include a short message.");
      return;
    }
    setStatus("Sent! We’ll get back to you within 24h.");
    setName("");
    setEmail("");
    setProjectType("");
    setBudget("");
    setTimeline("");
    setMessage("");
  }

  return (
    <section className="container-responsive py-8 sm:py-12">
      {/* Hero */}
      <div className="max-w-2xl space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          Let’s build your next big thing.
        </h1>
        <p className="text-base text-base-content/70">
          Tell us about your idea. We’ll reply with a tailored plan and clear
          next steps.
        </p>
      </div>

      {/* Actions above form */}
      <div className="mt-6 flex flex-wrap gap-3">
        <a className="btn btn-outline" href="#book">
          Book a Call
        </a>
        <a className="btn btn-outline" href="mailto:info@bitpoet.com">
          Send Email
        </a>
        <a
          className="btn btn-outline"
          href="https://wa.me/0000000000"
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp
        </a>
      </div>

      {/* Two-column */}
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        {/* Left: human touch */}
        <aside className="space-y-6">
          <div className="card bg-base-100 border border-base-200 shadow-sm">
            <div className="card-body">
              <div className="flex items-center gap-4">
                <Image
                  src="/bitpoet-logo.png"
                  alt="Bitpoet"
                  width={48}
                  height={48}
                  className="rounded"
                />
                <div>
                  <p className="font-medium">Bitpoet</p>
                  <p className="text-sm text-base-content/70">
                    Availability: limited openings this month
                  </p>
                </div>
              </div>
              <p className="text-sm text-base-content/80 mt-3">
                We design and build websites, SaaS, and internal tools. Expect a
                friendly, practical conversation.
              </p>
              <ul className="text-sm text-base-content/70 mt-3 space-y-1">
                <li>• Typical response: within 24h</li>
                <li>• Based in Morocco and Europe</li>
              </ul>
            </div>
          </div>
          <div className="text-sm text-base-content/70">
            Prefer to talk first?{" "}
            <a className="link" href="#book">
              Book a 20‑min intro call →
            </a>
          </div>
        </aside>

        {/* Right: form */}
        <form
          onSubmit={submit}
          className="card bg-base-100 border border-base-200 shadow-sm"
          aria-describedby="contact-note"
        >
          <div className="card-body space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="form-control">
                <label className="label" htmlFor="contact-name">
                  <span className="label-text">Name</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input input-bordered"
                  placeholder="Your name"
                  id="contact-name"
                  required
                />
              </div>
              <div className="form-control">
                <label className="label" htmlFor="contact-email">
                  <span className="label-text">Email</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input input-bordered"
                  placeholder="you@company.com"
                  id="contact-email"
                  required
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="form-control sm:col-span-1">
                <label className="label" htmlFor="contact-project-type">
                  <span className="label-text">Project type</span>
                </label>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="select select-bordered"
                  id="contact-project-type"
                  required
                >
                  <option value="" disabled>
                    Select…
                  </option>
                  <option value="website">Website</option>
                  <option value="saas">SaaS / Web App</option>
                  <option value="internal">Internal Tool</option>
                  <option value="ecommerce">E‑commerce</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-control sm:col-span-1">
                <label className="label" htmlFor="contact-budget">
                  <span className="label-text">Budget</span>
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="select select-bordered"
                  id="contact-budget"
                >
                  <option value="">Select…</option>
                  <option value="lt-2k">‹ 2k</option>
                  <option value="2k-10k">2k–10k</option>
                  <option value="gt-10k">10k+</option>
                </select>
              </div>
              <div className="form-control sm:col-span-1">
                <label className="label" htmlFor="contact-timeline">
                  <span className="label-text">Timeline</span>
                </label>
                <select
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="select select-bordered"
                  id="contact-timeline"
                >
                  <option value="">Select…</option>
                  <option value="asap">ASAP</option>
                  <option value="1-3">1–3 months</option>
                  <option value="flex">Flexible</option>
                </select>
              </div>
            </div>
            <div className="form-control">
              <label className="label" htmlFor="contact-message">
                <span className="label-text">Message</span>
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="textarea textarea-bordered h-32"
                placeholder="Briefly describe what you have in mind"
                id="contact-message"
                required
              />
            </div>
            <button className="btn btn-gradient btn-lg w-full" type="submit">
              Send Message →
            </button>
            {status && <p className="text-sm text-base-content/70">{status}</p>}
            <p id="contact-note" className="text-xs text-base-content/60">
              We usually reply within 24h. Your info is kept private.
            </p>
          </div>
        </form>
      </div>

      {/* Secondary options */}
      <div id="book" className="mt-10 space-y-2 text-sm text-base-content/70">
        <p>Prefer another channel?</p>
        <div className="flex flex-wrap gap-3">
          <a className="btn btn-outline" href="mailto:info@bitpoet.com">
            Email
          </a>
          <a
            className="btn btn-outline"
            href="https://wa.me/0000000000"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
          <a className="btn btn-ghost" href="#">
            Or book a 20‑min intro call →
          </a>
        </div>
      </div>
    </section>
  );
}
