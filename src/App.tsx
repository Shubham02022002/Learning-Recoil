import { useRecoilValue } from "recoil";
import {
  connectionAtom,
  jobsAtom,
  messageAtom,
  notificationAtom,
} from "./store/atoms";
import { allNotificationCount } from "./store/selectors";

function App() {
  const connectionNotificationCount = useRecoilValue(connectionAtom);
  const jobsNotificationCount = useRecoilValue(jobsAtom);
  const generalNotificationCount = useRecoilValue(notificationAtom);
  const messageNotificationCount = useRecoilValue(messageAtom);
  const globalNotificationCount = useRecoilValue(allNotificationCount);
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
