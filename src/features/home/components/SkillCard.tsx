import { Icon } from "@/shared/components/ui/Icon";

import { cn } from "@/shared/lib/cn";

import type { SkillItem } from "../data/skills";

type SkillCardProps = {
  skill: SkillItem;
  className?: string;
};

export function SkillCard({ skill, className }: SkillCardProps) {
  return (
    <article
      className={cn(
        "skill-card flex h-[137px] flex-col items-center justify-center gap-[0.7rem] rounded-[1.15rem] border border-white/15 bg-transparent px-2 py-[0.85rem] text-center [will-change:transform,opacity] xl:h-[124px] xl:gap-2 xl:rounded-2xl xl:py-3 2xl:h-[137px] 2xl:gap-[0.7rem] 2xl:rounded-[1.15rem] 2xl:py-[0.85rem]",
        className,
      )}
    >
      <span
        className="grid h-10 w-10 place-items-center overflow-hidden rounded-lg"
        aria-hidden
      >
        <Icon icon={skill.icon} className="h-10 w-10" />
      </span>
      <p className="max-w-full font-sans text-xs leading-tight font-light tracking-[0.01em] text-white/90">
        {skill.label}
      </p>
    </article>
  );
}
