import { Icon } from "@iconify/react";

import { cn } from "@/shared/lib/cn";

import type { SkillItem } from "../data/skills";

type SkillCardProps = {
  skill: SkillItem;
  className?: string;
};

export function SkillCard({ skill, className }: SkillCardProps) {
  return (
    <article className={cn("skill-card", className)}>
      <span className="skill-card-icon-wrap" aria-hidden>
        <Icon icon={skill.icon} className="skill-card-icon" />
      </span>
      <p className="skill-card-label">{skill.label}</p>
    </article>
  );
}
