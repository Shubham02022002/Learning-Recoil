import { useRecoilState, useRecoilValue } from "recoil";
import {
  connectionAtom,
  jobsAtom,
  messageAtom,
  notificationAtom,
} from "./store/atoms";
import { allNotificationCount } from "./store/selectors";
import { useEffect } from "react";
import axios from "axios";

function App() {
  const [connectionNotificationCount, setConnectionNotificationCount] =
    useRecoilState(connectionAtom);
  const [jobsNotificationCount, setJobsNotificationCount] =
    useRecoilState(jobsAtom);
  const [generalNotificationCount, setGeneralNotificationCount] =
    useRecoilState(notificationAtom);
  const [messageNotificationCount, setMessageNotificationCount] =
    useRecoilState(messageAtom);
  const globalNotificationCount = useRecoilValue(allNotificationCount);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const resp = await axios.get("http://localhost:3000/notifications");
        const { jobs, messages, network, notification } = resp.data;
        setConnectionNotificationCount(network);
        setJobsNotificationCount(jobs);
        setMessageNotificationCount(messages);
        setGeneralNotificationCount(notification);
      } catch (error) {
        console.error(error);
      }
    };
    fetchNotifications();
  });

  return (
    <>
      <button>Home</button>

      <button>
        Network (
        {connectionNotificationCount >= 99
          ? "99+"
          : connectionNotificationCount}
        )
      </button>
      <button>Jobs ({jobsNotificationCount})</button>
      <button>Notification ({generalNotificationCount})</button>
      <button>Messages ({messageNotificationCount})</button>

      <button>Me {globalNotificationCount}</button>
    </>
  );
}

export default App;
