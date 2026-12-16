import { styled, Popover, PopoverProps, popoverClasses } from "@mui/material";
import sysSizing from "../../sysMaterialUi/sizing/sysSizes";
import { ElementType } from "react";
import { sysShadows } from "../../sysMaterialUi/shadow/sysShadows";

interface IStyles {
  CustomPopover: ElementType<PopoverProps>;
}

const MyPopoverStyles: IStyles = {
  CustomPopover: styled(Popover)(({ theme }) => ({
    [`& .${popoverClasses.paper}`]: {
      maxWidth: "100vw",
      backgroundColor: theme.palette.background.default,
      borderRadius: sysSizing.radiusXs,
      padding: sysSizing.spacingFixedMd,
      marginTop: sysSizing.componentsInputPx,
      boxShadow: sysShadows.shadowCardDefault,
      border: `1px solid ${theme.palette.divider}`,
    },
  })),
};

export default MyPopoverStyles;
