import React from "react";
import Styles from "./sysSimpleLabelStyles";
import { SxProps, Theme } from "@mui/material";

interface ISysSimpleLabel {
  label: string;
  disabled: boolean;
  maxWidth?: string;
  sxMap?: {
    label?: SxProps<Theme>;
  };
}

export const SysSimpleLabel: React.FC<ISysSimpleLabel> = ({
  label,
  disabled,
  maxWidth = "1000px",
  sxMap,
}) => {
  return (
    <Styles.TypographyLabel
      sx={{
        maxWidth: maxWidth,
        color: (theme) =>
          disabled ? theme.palette.info.light : "rgba(0,0,0, 0.72)",
        ...sxMap?.label,
      }}
      variant="body2"
    >
      {label ?? "Escolha uma das opções"}
    </Styles.TypographyLabel>
  );
};
