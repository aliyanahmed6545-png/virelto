import { Container } from "@/components/ui/Container";
import { getTeam, getTexts } from "@/lib/data/site";
import { TeamCard } from "./TeamCard";

/** Hidden when there are no team members. */
export async function TeamSection() {
  const [team, texts] = await Promise.all([getTeam(), getTexts("about")]);
  if (team.length === 0) return null;

  return (
    <section id="team" className="band pb-0!">
      <Container>
        <h2>{texts.teamTitle}</h2>
        <p className="mt-4 max-w-[60ch] text-[17px] text-muted">
          {team.every((member) => member.placeholder)
            ? "Photos, names and links go here once VIRELTO sends them."
            : texts.teamText}
        </p>
        <ul className="mt-9 grid grid-cols-3 gap-5 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
          {team.map((member) => (
            <li key={member.id}>
              <TeamCard member={member} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
