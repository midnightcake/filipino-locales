// Filipino schedule descriptions for cRonstrue.

export class FilipinoCron {
  use24HourTimeFormatByDefault() {
    return false;
  }

  anErrorOccuredWhenGeneratingTheExpressionD() {
    return "Nagkaroon ng error sa paggawa ng description. Paki-check ang syntax ng cron expression.";
  }
  everyMinute() {
    return "kada minuto";
  }
  everyHour() {
    return "kada oras";
  }
  atSpace() {
    return "";
  }
  everyMinuteBetweenX0AndX1() {
    return "Kada minuto sa pagitan ng %s at %s";
  }
  at() {
    return "";
  }
  spaceAnd() {
    return " at";
  }
  everySecond() {
    return "kada segundo";
  }
  everyX0Seconds() {
    return "kada %s segundo";
  }
  secondsX0ThroughX1PastTheMinute() {
    return "mula ika-%s hanggang ika-%s na segundo ng kada minuto";
  }
  atX0SecondsPastTheMinute() {
    return "sa ika-%s na segundo ng kada minuto";
  }
  everyX0Minutes() {
    return "kada %s minuto";
  }
  minutesX0ThroughX1PastTheHour() {
    return "mula ika-%s hanggang ika-%s na minuto ng kada oras";
  }
  atX0MinutesPastTheHour() {
    return "sa ika-%s na minuto ng kada oras";
  }
  everyX0Hours() {
    return "kada %s oras";
  }
  betweenX0AndX1() {
    return "sa pagitan ng %s at %s";
  }
  atX0() {
    return "%s";
  }
  commaEveryDay() {
    return ", araw-araw";
  }
  commaEveryX0DaysOfTheWeek() {
    return ", kada %s araw ng linggo";
  }
  commaX0ThroughX1() {
    return ", mula %s hanggang %s";
  }
  commaAndX0ThroughX1() {
    return ", at mula %s hanggang %s";
  }
  first() {
    return "unang";
  }
  second() {
    return "ikalawang";
  }
  third() {
    return "ikatlong";
  }
  fourth() {
    return "ikaapat na";
  }
  fifth() {
    return "ikalimang";
  }
  commaOnThe() {
    return ", sa ";
  }
  spaceX0OfTheMonth() {
    return " %s ng buwan";
  }
  lastDay() {
    return "huling araw";
  }
  commaOnTheLastX0OfTheMonth() {
    return ", sa huling %s ng buwan";
  }
  commaOnlyOnX0() {
    return ", tuwing %s lang";
  }
  commaAndOnX0() {
    return ", at tuwing %s";
  }
  commaEveryX0Months() {
    return ", kada %s buwan";
  }
  commaOnlyInX0() {
    return ", tuwing %s lang";
  }
  commaOnlyInYearX0() {
    return ", sa taong %s lang";
  }
  commaOnTheLastDayOfTheMonth() {
    return ", sa huling araw ng buwan";
  }
  commaOnTheLastWeekdayOfTheMonth() {
    return ", sa huling araw ng trabaho ng buwan";
  }
  commaDaysBeforeTheLastDayOfTheMonth() {
    return ", %s araw bago ang huling araw ng buwan";
  }
  firstWeekday() {
    return "unang araw ng trabaho";
  }
  weekdayNearestDayX0() {
    return "araw ng trabaho na pinakamalapit sa ika-%s";
  }
  commaOnTheX0OfTheMonth() {
    return ", sa %s ng buwan";
  }
  commaEveryX0Days() {
    return ", kada %s araw";
  }
  commaBetweenDayX0AndX1OfTheMonth() {
    return ", mula ika-%s hanggang ika-%s ng buwan";
  }
  commaOnDayX0OfTheMonth() {
    return ", tuwing ika-%s ng buwan";
  }
  commaEveryHour() {
    return ", kada oras";
  }
  commaEveryX0Years() {
    return ", kada %s taon";
  }
  commaStartingX0() {
    return ", simula %s";
  }
  atReboot() {
    return "Isang beses lang, pagka-start";
  }
  onTheHour() {
    return "sa simula ng kada oras";
  }
  am() {
    return "AM";
  }
  pm() {
    return "PM";
  }
  daysOfTheWeek() {
    return ["Linggo", "Lunes", "Martes", "Miyerkules", "Huwebes", "Biyernes", "Sabado"];
  }
  monthsOfTheYear() {
    return [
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
    ];
  }
}

/** Adds Filipino to cRonstrue as "fil" and "tl". */
export function addFilipino(cronstrue) {
  const target = cronstrue.default ?? cronstrue;
  target.locales.fil = new FilipinoCron();
  target.locales.tl = target.locales.fil;
  return cronstrue;
}
