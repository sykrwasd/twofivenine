import type { Course } from "./types";
import { ISP560 } from "./isp560";
import { ISP565 } from "./isp565";
import { ISP611 } from "./isp611";

/** Subjects that have content, keyed by URL slug. Add a subject here once its slides are in. */
export const COURSES: Record<string, Course> = {
  isp560: ISP560,
  isp565: ISP565,
  isp611 : ISP611,
};

export const getCourse = (slug: string): Course | undefined => COURSES[slug.toLowerCase()];
