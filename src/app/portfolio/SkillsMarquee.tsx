import { about } from "../content/portfolioContent";

const skills = about.skills.flatMap((group) => group.items);

// The list is rendered twice and slid by exactly half its width, so the loop has no seam. The copy is hidden from assistive tech.
export function SkillsMarquee() {
  return (
    <section className="marquee" aria-label="Skills">
      <ul className="marquee-track">
        {[0, 1].map((copy) =>
          skills.map((skill) => (
            <li key={`${copy}-${skill}`} aria-hidden={copy === 1 || undefined}>
              {skill}
            </li>
          )),
        )}
      </ul>
    </section>
  );
}
