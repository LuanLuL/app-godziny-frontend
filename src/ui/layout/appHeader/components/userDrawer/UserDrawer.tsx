import React from "react";
import LogoutIcon from "@mui/icons-material/Logout";
import Styles from "./UserDrawerStyles";
import { useAppContext } from "../../../../../app/context/AppContext";
import { MyPopover } from "../../../../sysComponents/myPopover/MyPopover";
import { MyDivider } from "../../../../sysComponents/myDivider/MyDivider";
import SysIcon from "../../../../sysComponents/sysIcon/SysIcons";
import { Typography } from "@mui/material";
import { RecursosEnum } from "../../../../../modules/users/Enuns/RecursosEnum";
import { MyTooltip } from "../../../../sysComponents/myTooltip/MyTooltip";

interface IUserDrawerProps {
  anchorEl: HTMLElement | null;
  onClose: () => void;
}

export const UserDrawer: React.FC<IUserDrawerProps> = ({
  anchorEl,
  onClose,
}) => {
  const { user, logout } = useAppContext();

  const open = Boolean(anchorEl);

  const handleLogout = () => {
    onClose();
    logout();
  };

  if (!user) return null;

  return (
    <MyPopover
      id="user-drawer"
      open={open}
      anchorEl={anchorEl}
      onClose={onClose}
    >
      <Styles.Card>
        <Styles.Column>
          <Styles.Info>
            <Styles.Text variant="body2" color="info.light">
              {user.email}
            </Styles.Text>
            <Styles.Text variant="subtitle2">{user.nome}</Styles.Text>
          </Styles.Info>
          <MyTooltip
            title="Sair da conta"
            customWidth="150px"
            slotProps={{
              popper: {
                modifiers: [
                  {
                    name: "offset",
                    options: {
                      offset: [0, -8],
                    },
                  },
                ],
              },
            }}
          >
            <Styles.LogoutButton
              onClick={handleLogout}
              aria-label="Sair da conta"
            >
              <LogoutIcon />
            </Styles.LogoutButton>
          </MyTooltip>
        </Styles.Column>
        <MyDivider flexItem />
        <Styles.TagRecurso>
          <Typography variant="caption3">
            {RecursosEnum.NORMAL === user.tipo ? "Estudante" : "Administrador"}
          </Typography>
        </Styles.TagRecurso>
        {user?.curso && (
          <Styles.InfoLine>
            <SysIcon name="school" sx={{ color: (t) => t.palette.info.main }} />
            <Styles.Info>
              <Styles.Text variant="body2" color="info.light">
                {user.curso.sigla}
              </Styles.Text>
              <Styles.Text variant="subtitle2">{user.curso.nome}</Styles.Text>
            </Styles.Info>
          </Styles.InfoLine>
        )}
        <Styles.InfoLine>
          <SysIcon
            name="permContactCalendar"
            sx={{ color: (t) => t.palette.info.main }}
          />
          <Styles.Info>
            <Styles.Text variant="body2" color="info.light">
              Matrícula
            </Styles.Text>
            <Styles.Text variant="subtitle2">{user.matricula}</Styles.Text>
          </Styles.Info>
        </Styles.InfoLine>
        <Styles.InfoLine>
          <SysIcon name="schedule" sx={{ color: (t) => t.palette.info.main }} />
          <Styles.Info>
            <Styles.Text variant="body2" color="info.light">
              Carga horária complementar cumprida
            </Styles.Text>
            <Styles.Text variant="subtitle2">510,0</Styles.Text>
          </Styles.Info>
        </Styles.InfoLine>
      </Styles.Card>
    </MyPopover>
  );
};
