import Profile from "@/components/Profile";
import LinkCard from "@/components/LinkCard";

const links = [
  { label: "GitHub", url: "https://github.com/truecat" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/truecat" },
  { label: "Blog", url: "https://truecat.blog" },
];

export default function Home() {
  return (
    <main className="flex min-h-screen flex-1 flex-col items-center bg-zinc-50 px-4 py-16 dark:bg-black">
      <div className="flex w-full max-w-sm flex-col items-center gap-8">
        <Profile name="TrueCat" bio="Ultra-Stack Developer" />
        <div className="flex w-full flex-col gap-3">
          {links.map((link) => (
            <LinkCard key={link.label} label={link.label} url={link.url} />
          ))}
        </div>
      </div>
    </main>
  );
}
