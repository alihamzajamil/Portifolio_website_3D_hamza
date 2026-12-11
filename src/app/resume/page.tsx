import { config } from "@/data/config";
import ResumeView from "./resume-view";

export const metadata = {
  title: `Résumé | ${config.author}`,
  description:
    `Résumé of ${config.author} — Senior Full-Stack Engineer. View online or download the PDF.`,
};

export default function ResumePage() {
  return <ResumeView />;
}
