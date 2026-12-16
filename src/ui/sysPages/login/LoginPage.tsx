import { IconButton, Stack, Typography } from "@mui/material";
import Styles from "./LoginPageStyles";
import sysSizing from "../../sysMaterialUi/sizing/sysSizes";
import { MyDivider } from "../../sysComponents/myDivider/MyDivider";
import { SysTextField } from "../../sysComponents/sysForm/sysTextField/SysTextField";
import { SysButton } from "../../sysComponents/sysForm/sysButton/SysButton";
import { useState } from "react";
import SysIcon from "../../sysComponents/sysIcon/SysIcons";
import { SysCoverLoading } from "../../sysComponents/sysLoading/sysCoverLoading/SysCoverLoading";
import { SysForm } from "../../sysComponents/sysForm/SysForm";
import schema, { FormLoginPage } from "../../../auth/AuthSch";
import { authApi } from "../../../auth/AuthApi";
import { useAppContext } from "../../../app/context/AppContext";

export const LoginPage = () => {
  const { setUser } = useAppContext();
  const [valueForm, setValueForm] = useState<FormLoginPage>({
    email: "",
    senha: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (event: any) => {
    setValueForm({
      ...valueForm,
      [event.target.name]: event.target.value,
    });
  };

  const handleLogin = async (doc: FormLoginPage) => {
    try {
      setLoading(true);
      const usuario = await authApi.login(doc);
      setUser(usuario);
    } catch {
    } finally {
      setLoading(false);
    }
  };

  return (
    <Styles.Pagina>
      {loading ? (
        <SysCoverLoading label="Carregando..." size="medium" />
      ) : (
        <Styles.FormContainer>
          <Stack alignItems="center" textAlign="center">
            <Styles.ImgLogo
              src="/assets/imgs/logoGodzinyApp.png"
              alt="logoAppLogin"
            />
            <Typography variant="body1" color="sysText.auxiliary">
              Acesse sua conta para gerenciar suas horas complementares
            </Typography>
          </Stack>
          <SysForm schema={schema} doc={valueForm} onSubmit={handleLogin}>
            <Stack gap={sysSizing.spacingFixedMd} textAlign="center">
              <SysTextField
                name="email"
                value={valueForm.email}
                changeValue={handleChange}
                startIcon={<SysIcon name="mail" fontSize="small" />}
                autoComplete="username"
                sxMap={{
                  sysSimpleLabel: {
                    label: {
                      typography: "subtitle2",
                      marginBottom: sysSizing.spacingFixedSm,
                    },
                  },
                  container: { paddingTop: 0, paddingBottom: 0 },
                }}
              />
              <SysTextField
                label="Senha"
                name="senha"
                placeholder="Digite sua senha"
                value={valueForm.senha}
                changeValue={handleChange}
                type={showPassword ? "text" : "password"}
                startIcon={<SysIcon name="lock" fontSize="small" />}
                autoComplete="current-password"
                endIcon={
                  <IconButton
                    size="small"
                    edge="end"
                    aria-label={
                      showPassword ? "Ocultar senha" : "Mostrar senha"
                    }
                    onClick={() => setShowPassword((prev) => !prev)}
                    onMouseDown={(event) => event.preventDefault()}
                  >
                    <SysIcon
                      name={showPassword ? "visibilityOff" : "visibility"}
                      fontSize="small"
                    />
                  </IconButton>
                }
                sxMap={{
                  sysSimpleLabel: {
                    label: {
                      typography: "subtitle2",
                      marginBottom: sysSizing.spacingFixedSm,
                    },
                  },
                  container: { paddingTop: 0, paddingBottom: 0 },
                }}
              />
              <SysButton
                type="submit"
                mode={"primary"}
                label={"Entrar"}
                sxMap={{
                  button: {
                    borderRadius: sysSizing.radiusSm,
                    margin: `0px ${sysSizing.base.baseFixed075}`,
                  },
                }}
              />
            </Stack>
          </SysForm>
          <Stack gap={sysSizing.spacingFixedSm} textAlign="center">
            <MyDivider flexItem />
            <Typography variant="body2" color="sysText.auxiliary">
              Sistema de Gerenciamento de Horas Complementares
            </Typography>
          </Stack>
        </Styles.FormContainer>
      )}
    </Styles.Pagina>
  );
};
