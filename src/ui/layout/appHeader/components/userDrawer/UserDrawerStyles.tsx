import {
  Box,
  BoxProps,
  Typography,
  TypographyProps,
  styled,
  alpha,
  IconButton,
  IconButtonProps,
} from "@mui/material";

import { ElementType } from "react";
import sysSizing from "../../../../sysMaterialUi/sizing/sysSizes";

interface IStyles {
  Card: ElementType<BoxProps>;
  Column: ElementType<BoxProps>;
  InfoLine: ElementType<BoxProps>;
  Info: ElementType<BoxProps>;
  Text: ElementType<TypographyProps>;
  LogoutButton: ElementType<IconButtonProps>;
  TagRecurso: ElementType<BoxProps>;
}

const UserDrawerStyles: IStyles = {
  Card: styled(Box)(({ theme }) => ({
    width: "320px",
    display: "flex",
    flexDirection: "column",
    gap: sysSizing.spacingFixedMd,
  })),
  Column: styled(Box)(() => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: sysSizing.spacingFixedLg,
  })),
  InfoLine: styled(Box)(() => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    gap: sysSizing.spacingFixedSm,
  })),
  Info: styled(Box)(() => ({
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    flexDirection: "column",
  })),
  Text: styled(Typography)(() => ({
    maxWidth: "256px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    overflowWrap: "anywhere",
  })),
  LogoutButton: styled(IconButton)(({ theme }) => ({
    color: theme.palette.error.main,
    "&:hover": {
      backgroundColor: alpha(theme.palette.error.main, 0.08),
    },
  })),
  TagRecurso: styled(Box)(({ theme }) => ({
    minHeight: sysSizing.spacingFixedLg,
    lineHeight: sysSizing.spacingFixedLg,
    width: "240px",
    marginLeft: "auto",
    marginRight: "auto",
    color: theme.palette.primary.main,
    padding: `${sysSizing.spacingFixedXs} ${sysSizing.spacingFixedMd}`,
    borderRadius: sysSizing.radiusXl,
    background: theme.palette.primary.light,
    textAlign: "center",
  })),
};

export default UserDrawerStyles;
