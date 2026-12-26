// Filipino error messages for Zod 4.

const types = {
  string: "text",
  number: "number",
  int: "whole number",
  boolean: "true o false",
  date: "petsa",
  array: "listahan",
  null: "null",
  nan: "NaN",
};

const formats = {
  email: "email address",
  url: "URL",
  datetime: "petsa at oras",
  date: "petsa",
  time: "oras",
  duration: "tagal ng oras",
  ipv4: "IPv4 address",
  ipv6: "IPv6 address",
  e164: "phone number",
  credit_card: "credit card number",
  currency_code: "currency code",
  uuid: "UUID",
  jwt: "JWT",
  json_string: "JSON",
};

const sizes = { string: "character", file: "byte", array: "item", set: "item", map: "item" };

const typeOf = (input) => {
  if (input === null) return "null";
  if (Array.isArray(input)) return "array";
  if (Number.isNaN(input)) return "nan";
  if (input instanceof Date) return "date";
  return typeof input;
};

const show = (value) => (typeof value === "string" ? `"${value}"` : String(value));

function limit(issue, value, isMaximum) {
  const unit = sizes[issue.origin];
  const amount = issue.origin === "date" ? new Date(Number(value)).toISOString().slice(0, 10) : String(value);
  const text = unit ? `${amount} ${unit}${amount === "1" ? "" : "s"}` : amount;
  if (issue.exact) return `Dapat eksaktong ${text}`;

  let problem = isMaximum ? "Masyadong malaki" : "Masyadong maliit";
  if (issue.origin === "string") problem = isMaximum ? "Masyadong mahaba" : "Masyadong maikli";
  if (["array", "set", "map"].includes(issue.origin)) problem = isMaximum ? "Masyadong marami" : "Masyadong kaunti";
  if (issue.origin === "date") {
    const rule = isMaximum ? "bago ang" : "pagkatapos ng";
    return `Invalid ang petsa: dapat ${issue.inclusive ? `${amount} o ${isMaximum ? "mas maaga" : "mas huli"}` : `${rule} ${amount}`}`;
  }
  if (isMaximum) return `${problem}: dapat ${issue.inclusive ? "hindi hihigit sa" : "mas mababa sa"} ${text}`;
  return `${problem}: dapat ${issue.inclusive ? "hindi bababa sa" : "higit sa"} ${text}`;
}

export function localeError(issue) {
  switch (issue.code) {
    case "invalid_type": {
      const expected = types[issue.expected] ?? issue.expected;
      if (issue.input === undefined) return `Kailangan ito: dapat ${expected}`;
      const received = types[typeOf(issue.input)] ?? typeOf(issue.input);
      return `Invalid ang input: dapat ${expected}, pero ${received} ang natanggap`;
    }
    case "invalid_value":
      if (issue.values.length === 1) return `Invalid ang input: dapat ${show(issue.values[0])}`;
      return `Invalid ang napili: pumili sa ${issue.values.map(show).join(", ")}`;
    case "too_big":
      return limit(issue, issue.maximum, true);
    case "too_small":
      return limit(issue, issue.minimum, false);
    case "invalid_format":
      if (issue.format === "starts_with") return `Dapat magsimula sa "${issue.prefix}"`;
      if (issue.format === "ends_with") return `Dapat magtapos sa "${issue.suffix}"`;
      if (issue.format === "includes") return `Dapat may kasamang "${issue.includes}"`;
      if (issue.format === "regex") return "Hindi tugma sa tamang format";
      return `Invalid ang ${formats[issue.format] ?? issue.format}`;
    case "not_multiple_of":
      return `Dapat multiple ng ${issue.divisor}`;
    case "unrecognized_keys":
      return `Hindi kilalang key: ${issue.keys.map(show).join(", ")}`;
    case "invalid_key":
      return `Invalid ang key sa ${issue.origin}`;
    case "invalid_element":
      return `Invalid ang value sa ${issue.origin}`;
    default:
      return "Invalid ang input";
  }
}

/** Use with z.config(fil()). */
export const fil = () => ({ localeError });
