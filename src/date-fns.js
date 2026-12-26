// Filipino locale for date-fns.

const units = {
  Seconds: "segundo",
  Minutes: "minuto",
  Hours: "oras",
  Days: "araw",
  Weeks: "linggo",
  Months: "buwan",
  Years: "taon",
};

const prefixes = {
  lessThanX: "wala pang ",
  aboutX: "mga ",
  overX: "mahigit ",
  almostX: "halos ",
  x: "",
};

function formatDistance(token, count, options) {
  let result = "kalahating minuto";
  if (token !== "halfAMinute") {
    const [, prefix, unit] = /^(lessThanX|aboutX|overX|almostX|x)(\w+)$/.exec(token);
    result = `${prefixes[prefix]}${count} ${units[unit]}`;
  }
  if (!options?.addSuffix) return result;
  return options.comparison > 0 ? `${result} mula ngayon` : `${result} ang nakalipas`;
}

const pick =
  (formats, fallback) =>
  (options = {}) =>
    formats[options.width] ?? formats[fallback];

const formatLong = {
  date: pick({ full: "EEEE, MMMM d, y", long: "MMMM d, y", medium: "MMM d, y", short: "MM/dd/yyyy" }, "full"),
  time: pick({ full: "h:mm:ss a zzzz", long: "h:mm:ss a z", medium: "h:mm:ss a", short: "h:mm a" }, "full"),
  dateTime: pick(
    {
      full: "{{date}} 'nang' {{time}}",
      long: "{{date}} 'nang' {{time}}",
      medium: "{{date}}, {{time}}",
      short: "{{date}}, {{time}}",
    },
    "full",
  ),
};

const relative = {
  lastWeek: "'noong nakaraang' EEEE 'ng' p",
  yesterday: "'kahapon ng' p",
  today: "'ngayong araw ng' p",
  tomorrow: "'bukas ng' p",
  nextWeek: "'sa' EEEE 'ng' p",
  other: "P",
};

const quarters = ["unang quarter", "ikalawang quarter", "ikatlong quarter", "ikaapat na quarter"];

const months = {
  narrow: ["E", "P", "M", "A", "M", "H", "H", "A", "S", "O", "N", "D"],
  abbreviated: ["Ene", "Peb", "Mar", "Abr", "May", "Hun", "Hul", "Ago", "Set", "Okt", "Nob", "Dis"],
  wide: [
    "Enero",
    "Pebrero",
    "Marso",
    "Abril",
    "Mayo",
    "Hunyo",
    "Hulyo",
    "Agosto",
    "Setyembre",
    "Oktubre",
    "Nobyembre",
    "Disyembre",
  ],
};

const days = {
  narrow: ["L", "L", "M", "M", "H", "B", "S"],
  short: ["Li", "Lu", "Ma", "Mi", "Hu", "Bi", "Sa"],
  abbreviated: ["Lin", "Lun", "Mar", "Miy", "Huw", "Biy", "Sab"],
  wide: ["Linggo", "Lunes", "Martes", "Miyerkules", "Huwebes", "Biyernes", "Sabado"],
};

const dayPeriods = {
  am: "AM",
  pm: "PM",
  midnight: "hatinggabi",
  noon: "tanghali",
  morning: "umaga",
  afternoon: "hapon",
  evening: "gabi",
  night: "gabi",
};

const eras = { narrow: ["BC", "AD"], abbreviated: ["BC", "AD"], wide: ["Bago si Kristo", "Anno Domini"] };

const localize = {
  ordinalNumber: (value) => `ika-${Number(value)}`,
  era: (value, options = {}) => (eras[options.width] ?? eras.wide)[value],
  quarter: (value, options = {}) => {
    if (options.width === "narrow") return String(value);
    return options.width === "abbreviated" ? `K${value}` : quarters[value - 1];
  },
  month: (value, options = {}) => (months[options.width] ?? months.wide)[value],
  day: (value, options = {}) => (days[options.width] ?? days.wide)[value],
  dayPeriod: (value) => dayPeriods[value],
};

const finish = (text, length, value, options) => ({
  value: options.valueCallback ? options.valueCallback(value) : value,
  rest: text.slice(length),
});

const matchList =
  (lists, defaultWidth) =>
  (text, options = {}) => {
    const list = lists[options.width] ?? lists[defaultWidth];
    const index = list.findIndex((item) => text.toLowerCase().startsWith(item.toLowerCase()));
    return index < 0 ? null : finish(text, list[index].length, index, options);
  };

const matchPattern =
  (pattern, read) =>
  (text, options = {}) => {
    const found = pattern.exec(text);
    return found ? finish(text, found[0].length, read(found), options) : null;
  };

const match = {
  ordinalNumber: matchPattern(/^(?:ika-)?(\d+)/i, (found) => Number(found[1])),
  era: matchPattern(/^(bago si kristo|anno domini|bc|ad)/i, (found) => (/^b/i.test(found[1]) ? 0 : 1)),
  quarter: (text, options = {}) => {
    const index = quarters.findIndex((item) => text.toLowerCase().startsWith(item));
    if (index >= 0) return finish(text, quarters[index].length, index + 1, options);
    return matchPattern(/^k?([1-4])/i, (found) => Number(found[1]))(text, options);
  },
  month: matchList(months, "wide"),
  day: matchList(days, "wide"),
  dayPeriod: (text, options = {}) => {
    const key = Object.keys(dayPeriods).find((item) => text.toLowerCase().startsWith(dayPeriods[item].toLowerCase()));
    return key ? finish(text, dayPeriods[key].length, key, options) : null;
  },
};

export const fil = {
  code: "fil",
  formatDistance,
  formatLong,
  formatRelative: (token) => relative[token],
  localize,
  match,
  options: { weekStartsOn: 0, firstWeekContainsDate: 1 },
};
