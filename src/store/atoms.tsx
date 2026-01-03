import { atom } from "recoil";

export const notificationAtom = atom({
  key: "notificationAtom",
  default: {
    connections: 0,
    jobs: 0,
    messages: 0,
    notifications: 0,
  },
});
