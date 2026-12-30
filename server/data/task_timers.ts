import { Item } from "@shared/schema";

// These are defaults for finite, actionable time windows in the task text.
// The countdown is a convenience tool; it never gates task completion.
export const TASK_TIMER_DEFAULTS: Readonly<Record<string, number>> = {
  "csl-t02": 120,
  "csl-t03": 90,
  "csl-t07": 90,
  "csl-t08": 30,
  "csl-t09": 90,
  "csl-t10": 60,
  "csl-t11": 60,
  "csl-t13": 60,
  "csl-t14": 90,
  "csl-t15": 120,
  "csl-t16": 20,

  "md-t01": 60,
  "md-t02": 90,
  "md-t03": 90,
  "md-t04": 90,
  "md-t05": 30,
  "md-t06": 60,
  "md-t08": 15,
  "md-t09": 60,
  "md-t10": 90,
  "md-t11": 30,
  "md-t12": 120,
  "md-t13": 60,
  "md-t14": 90,
  "md-t15": 90,
  "md-t16": 90,
  "md-t17": 60,
  "md-t18": 180,

  "sss-t01": 60,
  "sss-t02b": 90,
  "sss-t04": 90,
  "sss-t06": 90,
  "sss-t07": 60,
  "sss-t08": 60,
  "sss-t09": 30,
  "sss-t11": 90,
  "sss-t12": 90,
  "sss-t13": 90,
  "sss-t15": 90,
  "sss-t16": 90,
  "sss-t17": 60,
  "sss-t18": 90,
  "sss-t19": 90,
  "sss-t20": 90,
  "sss-t22": 90,
  "sss-t23": 45,
  "sss-t23b": 40,
  "sss-t24": 8,
  "sss-t25": 90,
  "sss-t26": 90,
  "sss-t27": 120,
  "sss-t28": 120,

  "ps-t01": 120,
  "ps-t02": 120,
  "ps-t13": 180,
  "ps-t14": 15,
  "ps-t15": 60,
  "ps-t16": 240,
  "ps-t18": 90,
  "ps-t19": 20,
  "ps-t20": 120,
  "ps-t21": 20,
  "ps-t22": 600,

  "pd-t03": 480,
  "pd-t09": 20,
  "pd-t11": 360,
  "pd-t12": 120,
  "pd-t13": 300,
  "pd-t17": 480,
  "pd-t20": 2700,

  "hs-t03": 30,
  "hs-t04": 120,
  "hs-t05": 120,
  "hs-t06": 15,
  "hs-t09": 120,
  "hs-t12": 90,
  "hs-t18": 120,
  "hs-t22": 20,
  "hs-t23": 90,

  "swp-t01": 120,
  "swp-t02": 20,
  "swp-t04": 300,
  "swp-t05": 600,
  "swp-t06": 30,
  "swp-t08": 60,
  "swp-t10": 120,
  "swp-t12": 300,
  "swp-t13": 10,
  "swp-t14": 90,

  "bw-t01": 600,
  "bw-t03": 900,
  "bw-t04": 30,
  "bw-t05": 5,
  "bw-t08": 600,
  "bw-t11": 300,
  "bw-t12": 120,
  "bw-t13": 1800,
  "bw-t14": 1800,
  "bw-t16": 300,
  "bw-t17": 1200,
  "bw-t19": 60,
  "bw-t20": 3600,

  "rp-t02": 120,

  "int-t01": 900,
  "int-t04": 600,
  "int-t05": 720,
  "int-t07": 900,
  "int-t08": 1200,
  "int-t10": 900,
  "int-t12": 600,
  "int-t13": 1080,
  "int-t14": 1800,
  "int-t15": 2700,

  "ht-t03": 30,
  "ht-t01b": 180,
};

export function applyTaskTimerDefaults(items: Item[]): Item[] {
  return items.map((item) => {
    const durationSeconds = TASK_TIMER_DEFAULTS[item.id];
    if (
      item.type !== "task" ||
      durationSeconds === undefined ||
      item.timer === true
    ) {
      return item;
    }

    return {
      ...item,
      timer: true,
      timerType: "countdown",
      timerDurationSeconds: durationSeconds,
    };
  });
}