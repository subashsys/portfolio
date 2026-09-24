import {
  siReact,
  siNextdotjs,
  siExpress,
  siNodedotjs,
  siZod,
  siPrisma,
  siPostgresql,
  siMongodb,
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
          : "opacity-70 hover:opacity-100 transition-opacity duration-150"
      }
    >
      <svg
        role="img"
        viewBox="0 0 24 24"
        className="w-[22px] h-[22px] fill-foreground"
      >
        <path d={icon.path} />
      </svg>
    </div>
  );
}

const activeStack = [siReact, siNextdotjs, siExpress, siNodedotjs, 
  siZod, siPrisma,siPostgresql,siMongodb ,siRedis];

export function TechStack() {
  return (
    <div className="flex items-center gap-5 flex-wrap">
      {activeStack.map((icon) => (
        <Icon key={icon.title} icon={icon} />
      ))}
      
    </div>
  );
}