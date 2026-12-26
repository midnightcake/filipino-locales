# filipino-locales

Filipino (Tagalog) language support for popular JavaScript tools that do not include it yet.

| Tool                                                                 | What becomes Filipino    | Example                                                |
| -------------------------------------------------------------------- | ------------------------ | ------------------------------------------------------ |
| [date-fns](https://date-fns.org)                                     | Dates and time distances | `Linggo, Disyembre 27, 2026`                           |
| [Zod 4](https://zod.dev)                                             | Form and data errors     | `Masyadong maikli: dapat hindi bababa sa 8 characters` |
| [cRonstrue](https://github.com/bradymholt/cRonstrue)                 | Schedule descriptions    | `09:00 AM, mula Lunes hanggang Biyernes`               |
| [humanize-duration](https://github.com/EvanHahn/HumanizeDuration.js) | Time units               | `1 araw, 3 oras, 2 minuto`                             |

## Install

```sh
npm install github:midnightcake/filipino-locales
```

## Use

```js
import { format } from "date-fns";
import { fil } from "filipino-locales/date-fns";

format(new Date(2026, 11, 27), "PPPP", { locale: fil });
// Linggo, Disyembre 27, 2026
```

```js
import { z } from "zod";
import { fil } from "filipino-locales/zod";

z.config(fil());
```

```js
import cronstrue from "cronstrue";
import { addFilipino } from "filipino-locales/cronstrue";

addFilipino(cronstrue);
cronstrue.toString("*/5 * * * *", { locale: "fil" });
// Kada 5 minuto
```

```js
import humanizeDuration from "humanize-duration";
import { fil } from "filipino-locales/humanize-duration";

humanizeDuration(97320000, { language: "fil", languages: { fil } });
// 1 araw, 3 oras, 2 minuto
```

## Status

This is an early version. The wording was drafted with an AI assistant and revised after reading how Filipinos write in public Reddit threads. It favors everyday Filipino over formal Filipino. It can still be wrong, so corrections from Filipino speakers are very welcome. Please [open an issue](https://github.com/midnightcake/filipino-locales/issues) with the phrase, what sounds wrong, and what you would say instead.

## Develop

```sh
npm install
npm test
```

## License

MIT. Maintained by [Juliet Daphne Tariman](https://github.com/midnightcake).
