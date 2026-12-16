import type { AppContextType } from "../context/AppContext";

type NotificationHandler = AppContextType["showNotification"];

type NotificationOptions = Parameters<NotificationHandler>[0];

let notificationHandler: NotificationHandler | undefined;

export const registerNotificationHandler = (
  handler: NotificationHandler,
): (() => void) => {
  notificationHandler = handler;

  return () => {
    if (notificationHandler === handler) {
      notificationHandler = undefined;
    }
  };
};

export const notify = (options: NotificationOptions): void => {
  notificationHandler?.(options);
};
