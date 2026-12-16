import React from "react";
import { PopoverProps, SxProps, Theme } from "@mui/material";
import Styles from "./MyPopoverStyles";

interface IMyPopoverProps extends PopoverProps {
  sxMap?: {
    customPopover?: SxProps<Theme>;
  };
}

export const MyPopover: React.FC<IMyPopoverProps> = ({
  children,
  sxMap,
  anchorOrigin = {
    vertical: "bottom",
    horizontal: "left",
  },
  transformOrigin = {
    vertical: "top",
    horizontal: "left",
  },
  ...props
}) => {
  return (
    <Styles.CustomPopover
      {...props}
      anchorOrigin={anchorOrigin}
      transformOrigin={transformOrigin}
      sx={sxMap?.customPopover}
    >
      {children}
    </Styles.CustomPopover>
  );
};
