import assert from "node:assert/strict";
import { test } from "node:test";
import cronstrue from "cronstrue";
import { format, formatDistance, formatDistanceStrict, formatRelative, parse } from "date-fns";
import humanizeDuration from "humanize-duration";
import { z } from "zod";
import { addFilipino } from "../src/cronstrue.js";
import { fil as dateFil } from "../src/date-fns.js";
import { fil as durationFil } from "../src/humanize-duration.js";
import { fil as zodFil } from "../src/zod.js";

const locale = dateFil;
const base = new Date(2026, 11, 27, 9, 30);

test("date-fns: formats dates", () => {
  assert.equal(format(base, "PPPP", { locale }), "Linggo, Disyembre 27, 2026");
  assert.equal(format(base, "PPPPp", { locale }), "Linggo, Disyembre 27, 2026 nang 9:30 AM");
  assert.equal(format(base, "EEE, MMM do", { locale }), "Lin, Dis ika-27");
  assert.equal(format(base, "QQQQ B", { locale }), "ikaapat na quarter umaga");
});

test("date-fns: describes distances", () => {
  const later = new Date(2026, 11, 30, 9, 30);
  assert.equal(formatDistance(later, base, { locale, addSuffix: true }), "3 araw mula ngayon");
  assert.equal(formatDistance(base, later, { locale, addSuffix: true }), "3 araw ang nakalipas");
  assert.equal(formatDistance(new Date(2027, 5, 27), base, { locale }), "6 buwan");
  assert.equal(formatDistanceStrict(later, base, { locale }), "3 araw");
  assert.equal(formatDistance(base, base, { locale }), "wala pang 1 minuto");
});

test("date-fns: describes relative dates", () => {
  assert.equal(formatRelative(new Date(2026, 11, 28, 8, 0), base, { locale }), "bukas ng 8:00 AM");
  assert.equal(formatRelative(new Date(2026, 11, 26, 8, 0), base, { locale }), "kahapon ng 8:00 AM");
});

test("date-fns: reads every month and day back", () => {
  for (const pattern of ["MMMM d, yyyy", "MMM d, yyyy", "EEEE, MMMM d, yyyy", "MMMM do, yyyy", "PPPP p", "QQQQ yyyy"]) {
    for (let step = 0; step < 24; step++) {
      const date = new Date(2026, step % 12, 1 + step, 14, 0);
      const text = format(date, pattern, { locale });
      const again = format(parse(text, pattern, base, { locale }), pattern, { locale });
      assert.equal(again, text);
    }
  }
});

test("cronstrue: describes schedules", () => {
  addFilipino(cronstrue);
  const say = (cron) => cronstrue.toString(cron, { locale: "fil" });
  assert.equal(say("*/5 * * * *"), "Kada 5 minuto");
  assert.equal(say("0 9 * * 1-5"), "09:00 AM, mula Lunes hanggang Biyernes");
  assert.equal(say("0 8 * * MON#1"), "08:00 AM, sa unang Lunes ng buwan");
});

test("humanize-duration: names units", () => {
  const options = { language: "fil", languages: { fil: durationFil } };
  assert.equal(humanizeDuration(97320000, options), "1 araw, 3 oras, 2 minuto");
});

test("zod: explains errors", () => {
  z.config(zodFil());
  const message = (schema, value) => schema.safeParse(value).error.issues[0].message;
  assert.equal(message(z.string(), undefined), "Kailangan ito: dapat text");
  assert.equal(message(z.string(), 5), "Invalid ang input: dapat text, pero number ang natanggap");
  assert.equal(message(z.email(), "x"), "Invalid ang email address");
  assert.equal(message(z.string().min(8), "abc"), "Masyadong maikli: dapat hindi bababa sa 8 characters");
  assert.equal(message(z.string().length(4), "abc"), "Dapat eksaktong 4 characters");
  assert.equal(message(z.array(z.string()).max(1), ["a", "b"]), "Masyadong marami: dapat hindi hihigit sa 1 item");
  assert.equal(message(z.number().positive(), 0), "Masyadong maliit: dapat higit sa 0");
  assert.equal(
    message(z.date().max(new Date("2026-01-01")), new Date("2027-01-01")),
    "Invalid ang petsa: dapat 2026-01-01 o mas maaga",
  );
  assert.equal(message(z.enum(["oo", "hindi"]), "x"), 'Invalid ang napili: pumili sa "oo", "hindi"');
  assert.equal(message(z.strictObject({}), { a: 1 }), 'Hindi kilalang key: "a"');
  assert.equal(message(z.number().multipleOf(5), 3), "Dapat multiple ng 5");
  assert.equal(message(z.string().startsWith("PH"), "x"), 'Dapat magsimula sa "PH"');
});
