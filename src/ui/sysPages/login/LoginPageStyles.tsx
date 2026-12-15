import { Box, BoxProps, styled } from "@mui/material";
import { ComponentProps, ElementType } from "react";
import sysSizing from "../../sysMaterialUi/sizing/sysSizes";
import { sysShadows } from "../../sysMaterialUi/shadow/sysShadows";

interface IStyles {
  Pagina: ElementType<BoxProps>;
  FormContainer: ElementType<BoxProps>;
  ImgLogo: ElementType<ComponentProps<"img">>;
}

const LoginPageStyles: IStyles = {
  Pagina: styled(Box)(({ theme }) => ({
    width: "100%",
    minHeight: "100dvh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: sysSizing.spacingFixedMd,
    backgroundColor: theme.palette.primary.dark,
    backgroundImage: 'url("/assets/imgs/backgroundLogin.png")',
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  })),

  FormContainer: styled(Box)(({ theme }) => ({
    width: "100%",
    maxWidth: "450px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "stretch",
    padding: sysSizing.spacingFixedXl,
    gap: sysSizing.spacingFixedXl,
    background: theme.palette.background.paper,
    borderRadius: sysSizing.radiusSm,
    boxShadow: sysShadows.shadow24,
    [theme.breakpoints.down("sm")]: {
      padding: sysSizing.spacingFixedMd,
    },
  })),

  ImgLogo: styled("img")(({ theme }) => ({
    width: "100%",
    height: "auto",
    objectFit: "contain",
    maxWidth: "260px",

    [theme.breakpoints.down("sm")]: {
      maxWidth: "220px",
    },
  })),
};

export default LoginPageStyles;
