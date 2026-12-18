import { config } from "@/data/config";
import ResumeView from "./resume-view";

export const metadata = {
  title: `Résumé | ${config.author}`,
  description: `View or download the résumé of ${config.author}, ${config.tagline}.`,
};

export default function ResumePage() {
  return <ResumeView />;
}
