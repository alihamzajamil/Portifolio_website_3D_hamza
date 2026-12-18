import { config } from "@/data/config";
import { EXPERIENCE } from "@/data/constants";
import projects from "@/data/projects";
import { getBlogPosts } from "@/lib/mdx";

export function GET() {
  const {
    bio,
    location,
    freelancePlatform,
    skills,
    education,
    certifications,
    linkedinFollowers,
    linkedinConnections,
  } = config.profile;

  const projectLines = projects.map(({ title, category, live, github }) => {
    const hasLiveSite = live && live !== "#";
    const href = hasLiveSite ? live : github;
    const label = href ? `[${title}](${href})` : title;
    const source = hasLiveSite && github ? ` (source: ${github})` : "";
    return `- ${label}: ${category}${source}`;
  });

  const experience = EXPERIENCE.flatMap((e) => [
    `### ${e.title}, ${e.company}`,
    [e.employmentType, ...e.periods.map((p) => `${p.start} – ${p.end}`)]
      .filter(Boolean)
      .join(" · "),
    ...(e.location ? [e.location] : []),
    "",
    ...e.description.map((d) => `- ${d}`),
    "",
  ]);

  const posts = getBlogPosts().map(
    (post) => `- [${post.metadata.title}](${config.site}/blogs/${post.slug})`
  );

  const body = [
    `# ${config.author}`,
    "",
    `> ${config.tagline}`,
    "",
    ...(config.site ? [`Site: ${config.site}`, ""] : []),
    "## Profile",
    "",
    bio,
    "",
    `- Location: ${location}`,
    `- Freelance platform: ${freelancePlatform}`,
    `- Core skills: ${skills.join(", ")}`,
    `- LinkedIn: ${linkedinFollowers} followers, ${linkedinConnections} connections`,
    "",
    "## Education",
    "",
    ...education.map(({ degree, institution, period, grade }) =>
      `- ${degree}, ${institution} (${period}${grade ? ` · Grade ${grade}` : ""})`
    ),
    "",
    "## Certifications",
    "",
    ...certifications.map(({ title, issuer, issued }) => `- ${title}, ${issuer} (${issued})`),
    "",
    "## Projects",
    "",
    ...projectLines,
    "",
    "## Experience",
    "",
    ...experience,
    "## Writing",
    "",
    `- [Blog](${config.site}/blogs)`,
    ...posts,
    `- [Resume](${config.site}/resume)`,
    "",
    "## Contact",
    "",
    ...(config.email ? [`- Email: ${config.email.replace("@", "(at)")}`] : []),
    `- Contact: ${config.site}/#contact`,
    `- GitHub: ${config.social.github}`,
    `- LinkedIn: ${config.social.linkedin}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
