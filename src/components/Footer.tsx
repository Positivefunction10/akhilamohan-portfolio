import { ArrowUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { contacts, footerLine, profile } from "@/content/portfolio";

export function Footer() {
  return (
    <footer className="relative border-t border-border px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center">
        <p className="font-display text-2xl font-bold">{profile.name}</p>
        <p className="text-muted-foreground">{footerLine}</p>
        <ul className="flex gap-3">
          {contacts
            .filter((c) => c.url)
            .map(({ label, icon: Icon, url }) => (
              <li key={label}>
                <a
                  href={url}
                  aria-label={label}
                  {...(url?.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="glass card-hover flex size-11 items-center justify-center rounded-full text-foreground"
                >
                  <Icon className="size-5" strokeWidth={1.7} />
                </a>
              </li>
            ))}
        </ul>
        <Button asChild variant="glass" size="lg">
          <a href="#home">
            <ArrowUp />
            Back to top
          </a>
        </Button>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}
