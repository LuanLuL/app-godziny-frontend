import React, { ChangeEvent } from "react";
import { SxProps, TextFieldProps, Theme, Typography } from "@mui/material";
import Styles from "./SysTextFieldStyles";
import { SysSimpleLabel } from "../sysSimpleLabel/SysSimpleLabel";
import { InputAdornment } from "@mui/material";

type ISysTextField = {
  label?: string;
  value: string | null;
  placeholder?: string;
  maxWidth?: string;
  error?: boolean;
  msgError?: string;
  showNumberCaracters?: boolean;
  maxLength?: number;
  changeValue: (event: ChangeEvent<HTMLInputElement>) => void;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  sxMap?: {
    container?: SxProps<Theme>;
    sysSimpleLabel?: React.ComponentProps<typeof SysSimpleLabel>["sxMap"];
    textField?: SxProps<Theme>;
    errorMessageBody?: SxProps<Theme>;
    errorMessageText?: SxProps<Theme>;
  };
} & TextFieldProps;

export const SysTextField: React.FC<ISysTextField> = ({
  label = "Digite um texto",
  value,
  placeholder = `Digite o ${label ?? "texto"}`,
  maxWidth = "1000px",
  error = false,
  msgError = "Algo deu errado, por favor, tente novamente.",
  showNumberCaracters = false,
  maxLength = 15,
  changeValue,
  startIcon,
  endIcon,
  slotProps,
  sxMap,
  ...props
}) => {
  function onChange(event: ChangeEvent<HTMLInputElement>) {
    changeValue(event);
  }

  const showNumberCaractersComponent = () => {
    return (
      <Styles.ShowNumberCaractersBody>
        <Typography variant="caption">{`${value?.length ?? 0}/${maxLength}`}</Typography>
      </Styles.ShowNumberCaractersBody>
    );
  };

  return (
    <Styles.Container sx={sxMap?.container}>
      <SysSimpleLabel
        label={label}
        disabled={props.disabled ?? false}
        sxMap={sxMap?.sysSimpleLabel}
      />
      <Styles.MyTextField
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        sx={{
          maxWidth: maxWidth,
          ...sxMap?.textField,
        }}
        error={error}
        disabled={props.disabled}
        inputProps={{ maxLength: showNumberCaracters ? maxLength : undefined }}
        slotProps={{
          ...slotProps,
          input: (ownerState) => ({
            ...(typeof slotProps?.input === "function"
              ? slotProps.input(ownerState)
              : slotProps?.input),

            ...(startIcon && {
              startAdornment: (
                <InputAdornment position="start">{startIcon}</InputAdornment>
              ),
            }),

            ...(endIcon && {
              endAdornment: (
                <InputAdornment position="end">{endIcon}</InputAdornment>
              ),
            }),
          }),
        }}
        {...props}
      />
      <Styles.ErrorMessageBody
        sx={{ maxWidth: maxWidth, ...sxMap?.errorMessageBody }}
      >
        {error && (
          <Styles.ErrorMessageText
            variant="caption"
            color="error"
            sx={sxMap?.errorMessageText}
          >
            {msgError}
          </Styles.ErrorMessageText>
        )}
        {showNumberCaracters && showNumberCaractersComponent()}
      </Styles.ErrorMessageBody>
    </Styles.Container>
  );
};
