import Head from "next/head";
import profile from "../profile";

export default function Home() {
  return (
    <div>
      <Head>
        <title>{profile.name} | {profile.role}</title>
      </Head>
      <main className="max-w-4xl mx-auto p-6">
        <h1 className="text-4xl font-bold">{profile.name}</h1>
        <p className="text-xl opacity-80">{profile.role}</p>
        <p className="mt-4">{profile.summary}</p>

        <section className="mt-8">
          <h2 className="text-2xl font-semibold">Skills</h2>
          <div className="flex flex-wrap gap-2 mt-2">
            {profile.skills.map((s, i) => (
              <span key={i} className="border rounded-xl px-3 py-1 text-sm">{s}</span>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-semibold">Experience</h2>
          {profile.experience.map((job, i) => (
            <div key={i} className="mt-4">
              <h3 className="text-lg font-semibold">{job.title} — {job.company}</h3>
              <span className="text-sm opacity-70">{job.period}</span>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                {job.bullets.map((b, idx) => <li key={idx}>{b}</li>)}
              </ul>
            </div>
          ))}
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-semibold">Projects</h2>
          {profile.projects.map((p, i) => (
            <div key={i} className="mt-4">
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <span className="text-sm opacity-70">{p.period}</span>
              <p className="mt-2">{p.description}</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {p.stack.map((t, idx) => <span key={idx} className="border rounded-xl px-3 py-1 text-sm">{t}</span>)}
              </div>
            </div>
          ))}
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-semibold">Education</h2>
          <p>{profile.education[0].school} — see LinkedIn</p>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-semibold">Interests</h2>
          <p>{profile.interests.join(", ")}</p>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-semibold">Contact</h2>
          <p><a href={profile.links.github}>GitHub</a></p>
          <p><a href={profile.links.linkedin}>LinkedIn</a></p>
        </section>
      </main>
    </div>
  );
}
