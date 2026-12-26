export type Block =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "callout"; icon: string; text: string; tone?: "gray" | "accent" | "yellow" }
  | { type: "bullets"; items: string[] }
  | { type: "numbered"; items: string[] }
  | { type: "todo"; items: { text: string; done?: boolean }[] }
  | { type: "toggle"; title: string; items: string[] }
  | { type: "table"; columns: string[]; rows: string[][] }
  | { type: "quote"; text: string }
  | { type: "divider" };
