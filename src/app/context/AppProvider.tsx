import { Dispatch, useMemo } from "react";
import { type AppContextType, WizardAppCtx } from "./AppContext";
import { IShowDialogProps } from "../../ui/sysComponents/showDialog/ShowDialog";
import { IShowNotificationProps } from "../../ui/layout/appNotificationStack/components/showNotification/ShowNotification";
import { User } from "../../modules/users/api/userSch";

type ProviderProps = {
  children: React.ReactNode;
  user: User | null;
  setUser: Dispatch<React.SetStateAction<User | null>>;
  showNotification: (options: Omit<IShowNotificationProps, "position">) => void;
  showDialog: (options?: IShowDialogProps) => void;
  closeDialog: (
    event?: object,
    reason?: "backdropClick" | "escapeKeyDown",
    callBack?: (
      event?: object,
      reason?: "backdropClick" | "escapeKeyDown",
    ) => void,
  ) => void;
  isMobile: boolean;
  logout: () => void;
};

export const AppProvider: React.FC<ProviderProps> = ({
  children,
  user,
  setUser,
  showNotification,
  showDialog,
  closeDialog,
  isMobile,
  logout,
}) => {
  const value = useMemo<AppContextType>(
    () => ({
      user,
      setUser,
      showNotification,
      showDialog,
      closeDialog,
      isMobile,
      logout,
    }),
    [
      user,
      setUser,
      showNotification,
      showDialog,
      closeDialog,
      isMobile,
      logout,
    ],
  );

  return (
    <WizardAppCtx.Provider value={value}>{children}</WizardAppCtx.Provider>
  );
};
