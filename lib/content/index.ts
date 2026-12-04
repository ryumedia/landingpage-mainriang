import type { SchoolContent } from "./types";
import { preschool } from "./preschool";
import { sd } from "./sd";

export type SchoolKey = "preschool" | "sd";

export const schools: Record<SchoolKey, SchoolContent> = {
  preschool,
  sd
};

export type { SchoolContent, Branch } from "./types";
export { preschool } from "./preschool";
export { sd } from "./sd";
