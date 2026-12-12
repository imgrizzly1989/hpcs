import { Facebook, Instagram } from "lucide-react";
import { socialProfiles } from "@/lib/site";

export function SocialLinks() {
  return (
    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
      {socialProfiles.map(({ name, url }) => {
        const Icon = name === "Instagram" ? Instagram : Facebook;
        return (
          <a key={name} href={url} target="_blank" rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-2 hover:underline">
            <Icon size={18} aria-hidden="true" />{name}
          </a>
        );
      })}
    </div>
  );
}
