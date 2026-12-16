import React, { ChangeEvent } from "react";
import { FormControl, FormLabel, RadioProps, SxProps } from "@mui/material";
import Styles from "./SysRadioFieldStyles";
import { SysSimpleLabel } from "../sysSimpleLabel/SysSimpleLabel";
import sysSizing from "../../../sysMaterialUi/sizing/sysSizes";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import RadioButtonCheckedIcon from "@mui/icons-material/RadioButtonChecked";

import CheckBoxOutlinedIcon from "@mui/icons-material/CheckBoxOutlined";
import CheckBoxOutlineBlankOutlinedIcon from "@mui/icons-material/CheckBoxOutlineBlankOutlined";
import { Theme } from "@emotion/react";

export type IOptionToSysRadioField = {
  value: string;
  label: string;
};

interface ISysRadioField extends RadioProps {
  label?: string;
  value: string | null;
  options?: IOptionToSysRadioField[];
  maxWidth?: string;
  useCheckedIcon?: boolean;
  changeValue: (event: ChangeEvent<HTMLInputElement>) => void;
  sxMap?: {
    formControl?: SxProps<Theme>;
    container?: SxProps<Theme>;
    sysSimpleLabel?: React.ComponentProps<typeof SysSimpleLabel>["sxMap"];
    myFormControlLabel?: SxProps<Theme>;
    myRadio?: SxProps<Theme>;
  };
}

export const SysRadioField: React.FC<ISysRadioField> = ({
  label,
  value,
  options,
  maxWidth = "1000px",
  useCheckedIcon = false,
  changeValue,
  sxMap,
  ...props
}) => {
  function onChange(event: ChangeEvent<HTMLInputElement>) {
    changeValue(event);
  }

  return (
    <FormControl
      sx={{
        width: "100%",
        maxWidth: maxWidth,
        padding: sysSizing.base.baseFixed075,
        ...sxMap?.formControl,
      }}
    >
      <FormLabel id={`radio-buttons-group-${props.name}`}>
        <SysSimpleLabel
          label={label ?? "Escolha uma das opções"}
          disabled={props.disabled ?? false}
          sxMap={sxMap?.sysSimpleLabel}
        />
      </FormLabel>
      <Styles.Container
        aria-labelledby={`radio-buttons-group-${props.name}`}
        name={`controlled-radio-buttons-group-${props.name}`}
        value={value}
        sx={sxMap?.container}
        onChange={onChange}
      >
        {options?.map((item, index) => (
          <Styles.MyFormControlLabel
            sx={sxMap?.myFormControlLabel}
            key={`keyRadioInput${index}`}
            disabled={props.disabled ?? false}
            value={item.value}
            control={
              <Styles.MyRadio
                sx={sxMap?.myRadio}
                {...props}
                checkedIcon={
                  useCheckedIcon ? (
                    <CheckBoxOutlinedIcon />
                  ) : (
                    <RadioButtonCheckedIcon />
                  )
                }
                icon={
                  useCheckedIcon ? (
                    <CheckBoxOutlineBlankOutlinedIcon />
                  ) : (
                    <RadioButtonUncheckedIcon />
                  )
                }
              />
            }
            label={item.label}
          />
        ))}
      </Styles.Container>
    </FormControl>
  );
};
