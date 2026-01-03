import { selector } from "recoil";
import axios from "axios";

export const notificationQuery = selector({
  key: "notificationQuery",
  get: async () => {
    const resp = await axios.get("http://localhost:3000/notifications");
    return resp.data;
  },
});

export const allNotificationsCount = selector({
  key: "allNotificationsCount",
  get: ({ get }) => {
    const n = get(notificationQuery);
    return n.connections + n.jobs + n.messages + n.notifications;
  },
});
