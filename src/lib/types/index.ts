import type { Dictionary } from "@/i18n";

export type ContentExperience = Dictionary["experience"];
export type Entry = ContentExperience["jobs"][number];
export type Skill = Entry["skills"][number];

export interface Certificate {
  title: string;
  institution: string;
  link: string;
}

export type Technology = {
  name: string;
  icon: string;
};
