import { Home, Code2, FolderOpen, Trophy, Mail } from "lucide-react";
import { Dock, DockIcon } from "@/app/components/ui/dock";

const items = [["hero","Home",Home],["code-matrix","Stats",Code2],["projects","Projects",FolderOpen],["achievements","Achievements",Trophy],["contact","Contact",Mail]] as const;

export default function DockNav() {
  return (
    <nav aria-label="Sections" className="hidden lg:block fixed bottom-3 inset-x-0 z-40">
      <Dock className="mt-0 bg-background/80 border-foreground/15">
        {items.map(([id, label, Icon]) => (
          <DockIcon key={id}>
            <button aria-label={label} title={label} className="size-full grid place-items-center"
              onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })}>
              <Icon className="size-5" />
            </button>
          </DockIcon>
        ))}
      </Dock>
    </nav>
  );
}
