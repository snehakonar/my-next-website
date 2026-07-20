import { createDirectus, rest } from "@directus/sdk";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const directusHost: string = "https://admin.live.sevenverse.in";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getAssetUri(uid: string) {
  return `${directusHost}/assets/${uid}`;
}

export const directusClient = createDirectus(directusHost).with(rest());

export const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function formatDate(date: string) {
  const month = months[new Date(date).getMonth()];
  const dateNo = new Date(date).getDate();
  const year = new Date(date).getFullYear();
  return `${month} ${dateNo}, ${year}`;
}
