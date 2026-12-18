import { config } from "@/data/config";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeader } from "./section-header";

export default function ProfileDetails() {
  const {
    bio,
    location,
    freelancePlatform,
    linkedinFollowers,
    linkedinConnections,
    skills,
    education,
    certifications,
  } = config.profile;

  return (
    <section
      id="about"
      aria-label={`About ${config.author}`}
      className="relative z-10 mx-auto max-w-5xl scroll-mt-16 px-4 py-16 md:px-8 md:py-20"
    >
      <SectionHeader id="about" title="About" className="static mb-10" />
      <div className="grid gap-5 md:grid-cols-2">
        <Card className="md:col-span-2">
          <CardContent className="grid gap-6 p-6 md:grid-cols-[minmax(0,1fr)_16rem] md:gap-8 md:p-8">
            <div className="space-y-5">
              <p className="leading-relaxed text-muted-foreground">{bio}</p>
              <ul aria-label="Core skills" className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li key={skill}>
                    <Badge variant="secondary">{skill}</Badge>
                  </li>
                ))}
              </ul>
            </div>

            <dl className="space-y-4 border-t border-border pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
              <div>
                <dt className="text-sm text-muted-foreground">Location</dt>
                <dd className="font-semibold">{location}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Freelance platform</dt>
                <dd className="font-semibold">{freelancePlatform}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">LinkedIn</dt>
                <dd className="font-semibold">
                  <a
                    href={config.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-muted-foreground/60 underline-offset-4 hover:decoration-foreground"
                  >
                    {linkedinFollowers} followers · {linkedinConnections} connections
                  </a>
                </dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Education</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="divide-y divide-border">
              {education.map(({ degree, institution, period, grade }) => (
                <li key={degree} className="space-y-1 py-4 first:pt-0 last:pb-0">
                  <h4 className="font-semibold">{degree}</h4>
                  <p className="text-sm text-muted-foreground">{institution}</p>
                  <p className="font-mono text-xs text-muted-foreground">
                    {period}{grade && ` · Grade ${grade}`}
                  </p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Certifications</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="divide-y divide-border">
              {certifications.map(({ title, issuer, issued }) => (
                <li key={title} className="space-y-1 py-4 first:pt-0 last:pb-0">
                  <h4 className="font-semibold">{title}</h4>
                  <p className="text-sm text-muted-foreground">{issuer}</p>
                  <p className="font-mono text-xs text-muted-foreground">Issued {issued}</p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
