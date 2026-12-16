/* eslint-disable */
import React, { useCallback, useState, useLayoutEffect } from "react";
import { useTheme, useMediaQuery } from "@mui/material";
import { AppLayout } from "../ui/layout/appLayout/AppLayout";
import {
  AppNotificationStack,
  IAppNotification,
} from "../ui/layout/appNotificationStack/AppNotificationStack";
import { MAX_NOTIFICATIONS } from "../shared/typings/ConfigEnvironment";
import { ISysGeneralComponentsCommon } from "../shared/typings/DefaultTypings";
import {
  IShowDialogProps,
  ShowDialog,
} from "../ui/sysComponents/showDialog/ShowDialog";
import { AppProvider } from "./context/AppProvider";
import { User } from "../modules/users/api/userSch";
import { registerNotificationHandler } from "./service/NotificationService";
import { clearToken } from "../auth/AuthToken";

const defaultState: ISysGeneralComponentsCommon = { open: false };

export const UseAppController: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [notifications, setNotifications] = useState<IAppNotification[]>([]);
  const [showDialog, setShowDialog] = useState<IShowDialogProps>(defaultState);

  const addNotification = useCallback((notif: Omit<IAppNotification, "id">) => {
    const next = { ...notif, id: crypto.randomUUID() };

    setNotifications((prev) => {
      const oldNotifications =
        prev.length >= Number(MAX_NOTIFICATIONS || 0)
          ? prev.slice(0, Number(MAX_NOTIFICATIONS) - 1)
          : prev;

      return [next, ...oldNotifications];
    });
  }, []);

  useLayoutEffect(() => {
    return registerNotificationHandler(addNotification);
  }, [addNotification]);

  const removeNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const logout = useCallback(() => {
    clearToken();
    setUser(null);
  }, []);

  const showDialogHandler = useCallback((props?: IShowDialogProps) => {
    props?.onOpen?.();
    setShowDialog({
      ...showDialog,
      ...props,
      close: (event?: {}, reason?: "backdropClick" | "escapeKeyDown") =>
        handleCloseDialog(event, reason, props?.onClose),
      open: true,
    });
  }, []);

  const handleCloseDialog = useCallback(
    (
      event?: {},
      reason?: "backdropClick" | "escapeKeyDown",
      callBack?: (
        event?: {},
        reason?: "backdropClick" | "escapeKeyDown",
      ) => void,
    ) => {
      setShowDialog(defaultState);
      callBack?.(event, reason);
    },
    [],
  );

  return (
    <AppProvider
      user={user}
      setUser={setUser}
      showNotification={addNotification}
      showDialog={showDialogHandler}
      closeDialog={handleCloseDialog}
      isMobile={isMobile}
      logout={logout}
    >
      <AppLayout />
      <AppNotificationStack
        notifications={notifications}
        removeNotification={removeNotification}
      />
      <ShowDialog {...showDialog} />
    </AppProvider>
  );
};

export default UseAppController;
