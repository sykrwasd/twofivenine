import type { Course } from "./types";
import { SUBJECTS, slug } from "@/data/subjects";
import { ISP560 } from "./isp560";
import { ISP565 } from "./isp565";
import { ISP611 } from "./isp611";

/** Subjects that have content, keyed by URL slug. Add a subject here once its slides are in. */
export const COURSES: Record<string, Course> = {
  isp560: ISP560,
  isp565: ISP565,
  isp611: ISP611,
};

export const getCourse = (slug: string): Course | undefined => COURSES[slug.toLowerCase()];

// Every course here must be marked `ready: true` in src/data/subjects.ts (and only those), or the home page and
// contribute page would treat it as empty. Fail the build with a clear message instead of shipping that.
{
  const registered = new Set(Object.keys(COURSES));
  const ready = new Set(SUBJECTS.filter((s) => s.ready).map((s) => slug(s.code)));
  const notReady = [...registered].filter((k) => !ready.has(k));
  const noCourse = [...ready].filter((k) => !registered.has(k));
  if (notReady.length || noCourse.length) {
    throw new Error(
      [
        notReady.length && `Add \`ready: true\` in src/data/subjects.ts for: ${notReady.join(", ")}`,
        noCourse.length && `Marked ready in src/data/subjects.ts but not registered in src/courses/index.ts: ${noCourse.join(", ")}`,
      ]
        .filter(Boolean)
        .join("\n"),
    );
  }
}
