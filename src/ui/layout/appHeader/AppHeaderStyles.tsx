import { ElementType } from "react";
import {
  Avatar,
  AvatarProps,
  SxProps,
  Theme,
  alpha,
  styled,
} from "@mui/material";
import Box, { BoxProps } from "@mui/material/Box";
import sysSizing from "../../sysMaterialUi/sizing/sysSizes";

interface IStyles {
  HeaderTitle: ElementType<BoxProps>;
  HeaderRoutes: ElementType<BoxProps>;
  HeaderOptions: ElementType<BoxProps>;
  UserAvatar: ElementType<AvatarProps>;
}

const AppHeaderStyles: IStyles = {
  HeaderTitle: styled(Box)(() => ({
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "center",
    flexGrow: 4,
  })),
  HeaderRoutes: styled(Box)(() => ({
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: sysSizing.spacingFixedXl,
    flexGrow: 6,
  })),
  HeaderOptions: styled(Box)(() => ({
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: sysSizing.spacingFixedMd,
  })),
  UserAvatar: styled(Avatar)(({ theme }) => ({
    width: "48px",
    height: "48px",
    flexShrink: 0,
    fontSize: "18px",
    fontWeight: 600,
    backgroundColor: alpha(theme.palette.primary.main, 0.1),
    color: theme.palette.primary.main,
  })),
};

const appHeaderStyles = {
  imgLogo: (isMobile: boolean): SxProps<Theme> => ({
    width: "100%",
    height: "auto",
    objectFit: "contain",
    maxWidth: isMobile ? "130px" : "160px",
  }),
};

export default AppHeaderStyles;

export { appHeaderStyles };
