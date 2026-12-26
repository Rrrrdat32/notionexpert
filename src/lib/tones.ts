export type Tone = "gray" | "brown" | "orange" | "yellow" | "green" | "blue" | "purple" | "pink" | "red";

export const toneClass: Record<Tone, string> = {
  gray: "bg-[#E9E9E7] text-[#4A4945]",
  brown: "bg-[#EEE0DA] text-[#5C3B23]",
  orange: "bg-[#FADEC9] text-[#73391A]",
  yellow: "bg-[#FDECC8] text-[#6B4F0F]",
  green: "bg-[#DBEDDB] text-[#1C3829]",
  blue: "bg-[#D3E5EF] text-[#183347]",
  purple: "bg-[#E8DEEE] text-[#412454]",
  pink: "bg-[#F5E0E9] text-[#4C2337]",
  red: "bg-[#FFE2DD] text-[#5D1715]",
};

export const dotClass: Record<Tone, string> = {
  gray: "bg-[#9B9A97]",
  brown: "bg-[#A27763]",
  orange: "bg-[#D9730D]",
  yellow: "bg-[#CB912F]",
  green: "bg-[#448361]",
  blue: "bg-[#337EA9]",
  purple: "bg-[#9065B0]",
  pink: "bg-[#C14C8A]",
  red: "bg-[#D44C47]",
};
