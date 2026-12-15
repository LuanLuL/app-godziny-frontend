import React from "react";
import { ButtonProps, SxProps, Theme, Typography } from "@mui/material";
import { SysButtonContainer } from "./sysButtonStyles";

interface ISysButtonProps extends ButtonProps {
  mode: "primary" | "secondary" | "link";
  label: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  sxMap?: {
    button?: SxProps<Theme>;
    label?: SxProps<Theme>;
  };
}

export const SysButton: React.FC<ISysButtonProps> = ({
  mode,
  label,
  onClick = () => {},
  sxMap,
  ...props
}) => {
  return (
    <SysButtonContainer
      mode={mode}
      sx={sxMap?.button}
      onClick={onClick}
      {...props}
    >
      <Typography variant="body1" sx={sxMap?.label}>
        {label}
      </Typography>
    </SysButtonContainer>
  );
};
