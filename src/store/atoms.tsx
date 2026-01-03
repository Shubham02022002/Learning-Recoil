import { atom } from "recoil";

export const connectionAtom = atom({
  key: "conectionAtom",
  default: 2,
});
export const jobsAtom = atom({
  key: "jobsAtom",
  default: 0,
});
export const notificationAtom = atom({
  key: "notificationAtom",
  default: 12,
});
export const messageAtom = atom({
  key: "messageAtom",
  default: 0,
});
