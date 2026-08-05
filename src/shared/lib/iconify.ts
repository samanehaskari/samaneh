"use client";

import { addCollection } from "@iconify/react/offline";
import { icons as deviconIcons } from "@iconify-json/devicon";
import { icons as fluentColorIcons } from "@iconify-json/fluent-color";
import { icons as lucideIcons } from "@iconify-json/lucide";
import { icons as mdiIcons } from "@iconify-json/mdi";
import { icons as skillIcons } from "@iconify-json/skill-icons";
import { icons as solarIcons } from "@iconify-json/solar";
import { icons as svgSpinnersIcons } from "@iconify-json/svg-spinners";

const collections = [
  deviconIcons,
  fluentColorIcons,
  lucideIcons,
  mdiIcons,
  skillIcons,
  solarIcons,
  svgSpinnersIcons,
] as const;

for (const collection of collections) {
  addCollection(collection);
}
