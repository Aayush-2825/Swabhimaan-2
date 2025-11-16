import fs from "fs";
import path from "path";

type StoryBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'quote'; text: string; author?: string }
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'stats'; items: { value: string; label: string }[] }
  | { type: 'list'; items: string[] }
  | { type: 'profile'; name: string; age: number; story: string; income: string }
  | { type: 'table'; headers: string[]; rows: string[][] };


interface Story {
  slug: string;
  title: string;
  subtitle: string;
  location: string;
  heroImage: string;
  content: StoryBlock[];
  footer: string;
}


const swabhimaanStoriesDir = path.join(
  process.cwd(),
  "src",
  "data",
  "stories",
  "Terms"
);

export function getAllTerm(): Story[] {
  const filenames = fs.readdirSync(swabhimaanStoriesDir);
  return filenames
      .filter((f) => f.endsWith('.json'))
      .map((f) => {
        const fullPath = path.join(swabhimaanStoriesDir, f);
        let fileContents = fs.readFileSync(fullPath, 'utf16le');
        if (fileContents.charCodeAt(0) === 0xFEFF) {
        fileContents = fileContents.slice(1);
    }
        return JSON.parse(fileContents) as Story;
      });
}

export function getTerm(): Story | undefined {
  return getAllTerm().find((s) => s.slug === "terms-and-conditions");
}