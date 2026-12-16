import { createContext, Dispatch, useContext } from "react";
import { IShowNotificationProps } from "../../ui/layout/appNotificationStack/components/showNotification/ShowNotification";
import { IShowDialogProps } from "../../ui/sysComponents/showDialog/ShowDialog";
import { User } from "../../modules/users/api/userSch";

export type AppContextType = {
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

export const WizardAppCtx = createContext<AppContextType | undefined>(
  undefined,
);

export const useAppContext = (): AppContextType => {
  const ctx = useContext(WizardAppCtx);
  if (!ctx)
    throw new Error("useAppContext deve ser usado dentro de useAppProvider");

  return ctx;
};
