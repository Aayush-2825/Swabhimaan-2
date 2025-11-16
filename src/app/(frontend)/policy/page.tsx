import { StoryRenderer } from "@/components/StoryRenderer";
import { getTerm } from "@/lib/term";
import { notFound } from "next/navigation";

export default function TermsPage() {

  const terms = getTerm();
  if (!terms) notFound();

  return (
    <StoryRenderer story={terms}/>
  );
}