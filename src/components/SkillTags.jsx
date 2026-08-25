/**
 * A row of small skill/tag pills.
 * Usage: <SkillTags tags={["React", "Node.js"]} />
 */
function SkillTags({ tags = [] }) {
  return (
    <ul className="mt-4 flex flex-wrap items-center justify-center gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-ink/10 bg-ink/5 px-3 py-1 font-body text-xs font-medium text-ink/70 transition-colors hover:border-accent/30 hover:bg-accent/10 hover:text-accent-dark"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

export default SkillTags;
