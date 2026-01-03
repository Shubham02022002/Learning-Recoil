import { selector } from "recoil";
import {
  connectionAtom,
  jobsAtom,
  messageAtom,
  notificationAtom,
} from "./atoms";

export const allNotificationCount = selector({
  key: "allNotificationCount",
  get: ({ get }) => {
    const connectionCount = get(connectionAtom);
    const jobsCount = get(jobsAtom);
    const gnCount = get(notificationAtom);
    const messageCount = get(messageAtom);

    return connectionCount + jobsCount + gnCount + messageCount;
  },
});
