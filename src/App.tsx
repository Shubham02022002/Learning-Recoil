import { useRecoilValueLoadable } from "recoil";
import { notificationQuery, allNotificationsCount } from "./store/selectors";

function App() {
  const notifications = useRecoilValueLoadable(notificationQuery);
  const total = useRecoilValueLoadable(allNotificationsCount);

  if (notifications.state === "loading") return <div>Loading...</div>;
  if (notifications.state === "hasError") return <div>Error</div>;

  const n = notifications.contents;

  return (
    <>
      <button>Home</button>
      <button>Network ({n.connections >= 99 ? "99+" : n.connections})</button>
      <button>Jobs ({n.jobs})</button>
      <button>Notification ({n.notifications})</button>
      <button>Messages ({n.messages})</button>
      <button>Me {total.contents}</button>
    </>
  );
}

export default App;
