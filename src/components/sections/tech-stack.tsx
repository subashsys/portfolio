import {
  siReact,
  siNextdotjs,
  siExpress,
  siNodedotjs,
  siZod,
  siPrisma,
  siPostgresql,
  siRedis
} from "simple-icons/icons";

function Icon({
  icon,
  inactive = false,
}: {
  icon: { path: string; title: string };
  inactive?: boolean;
}) {
  return (
    <div
      title={icon.title}
      className={
        inactive
          ? "opacity-30 grayscale"
          : "opacity-90 hover:opacity-100 transition-opacity"
      }
    >
      <svg
        role="img"
        viewBox="0 0 24 24"
        className="w-5 h-5 md:w-6 md:h-6 fill-foreground"
      >
        <path d={icon.path} />
      </svg>
    </div>
  );
}

const activeStack = [siReact, siNextdotjs, siExpress, siNodedotjs, 
  siZod, siPrisma,siPostgresql ,siRedis];

export function TechStack() {
  return (
    <div className="flex items-center gap-4 md:gap-5 mt-2 flex-wrap">
      {activeStack.map((icon) => (
        <Icon key={icon.title} icon={icon} />
      ))}
      
    </div>
  );
}