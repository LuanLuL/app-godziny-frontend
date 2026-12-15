import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import { IconTooltip } from "../../sysComponents/iconTooltip/IconTooltip";
import {
  BasicMenu,
  IoptionsToBasicMenu,
} from "../../sysComponents/basicMenu/BasicMenu";
import { SysButton } from "../../sysComponents/sysForm/sysButton/SysButton";
import { SysToggleField } from "../../sysComponents/sysForm/sysToggleField/SysToggleField";
import { SysTextField } from "../../sysComponents/sysForm/sysTextField/SysTextField";
import {
  IOptionToSysRadioField,
  SysRadioField,
} from "../../sysComponents/sysForm/sysRadioField/SysRadioField";
import { SysDatePicker } from "../../sysComponents/sysForm/sysDatePicker/SysDatePicker";
import { useAppContext } from "../../../app/context/AppContext";
import DeleteDialog from "../../sysComponents/showDialog/custom/deleteDialog/DeleteDialog";
import ConfirmDialog from "../../sysComponents/showDialog/custom/confirmDialog/ConfirmDialog";
import SysIcon from "../../sysComponents/sysIcon/SysIcons";
import {
  IOptionToSysSelectField,
  SysSelectField,
} from "../../sysComponents/sysForm/sysSelectField/SysSelectField";
import { SysSelectMultipleField } from "../../sysComponents/sysForm/sysSelectMultipleField/SysSelectMultipleField";
import {
  ComplexTable,
  IRowComplexTableProps,
} from "../../sysComponents/complexTable/ComplexTable";
import { usePaginationAndSort } from "../../../shared/hooks/usePaginationAndSorts";
import sysSizing from "../../sysMaterialUi/sizing/sysSizes";
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
  withCredentials: true,
});

interface IUser {
  matricula: string | null;
  cursoSigla: string;
  nome: string;
  email: string;
  tipo: "NORMAL" | "ADMIN";
  createdAt: string;
}

const users: IUser[] = [
  {
    matricula: null,
    cursoSigla: "ENG_CIVIL_UEMG",
    nome: "Gabriel",
    email: "gabriel@uemg.com",
    tipo: "NORMAL",
    createdAt: "19/08/2024",
  },
  {
    matricula: "202400123",
    cursoSigla: "ENG_COMP_UEMG",
    nome: "Ana Silva",
    email: "ana.silva@uemg.com",
    tipo: "NORMAL",
    createdAt: "10/09/2024",
  },
  {
    matricula: "202400456",
    cursoSigla: "MED_UEMG",
    nome: "Lucas Oliveira",
    email: "lucas.oliveira@uemg.com",
    tipo: "ADMIN",
    createdAt: "05/10/2024",
  },
  {
    matricula: "202400789",
    cursoSigla: "ENG_CIVIL_UEMG",
    nome: "Mariana Costa",
    email: "mariana.costa@uemg.com",
    tipo: "NORMAL",
    createdAt: "21/11/2024",
  },
  {
    matricula: null,
    cursoSigla: "DIR_UEMG",
    nome: "Pedro Santos",
    email: "pedro.santos@uemg.com",
    tipo: "NORMAL",
    createdAt: "12/01/2025",
  },
];

type Form = {
  toggleInput: boolean;
  textInput: string;
  radioInput: string;
  dateInput: Date | null;
  selectInput: string;
  selectMultipleInput: string[];
};

export const Example = () => {
  const storageKey = "exampleState";
  const { showNotification, showDialog, closeDialog } = useAppContext();

  const { page, handlePageChange } = usePaginationAndSort({
    storageKey,
  });

  const [valueForm, setValueForm] = useState<Form>({
    toggleInput: false,
    textInput: "",
    radioInput: "",
    dateInput: null,
    selectInput: "",
    selectMultipleInput: [],
  });

  const handleChange = (event: any) => {
    setValueForm({
      ...valueForm,
      [event.target.name]: event.target.value,
    });
  };

  const handleBoolean = (event: any) => {
    setValueForm({
      ...valueForm,
      [event.target.name]: event.target.checked,
    });
  };

  const handleDateChange = (date: Date | null) => {
    setValueForm({
      ...valueForm,
      dateInput: date,
    });
  };

  const optionsToBasicMenu: IoptionsToBasicMenu[] = [
    {
      label: "Opção 1",
      onClick: () => {
        console.log("Selecionei a opção 1 = ");
      },
    },
    {
      label: "Opção 2",
      onClick: () => {
        console.log("Selecionei a opção 2");
      },
    },
    {
      label: "Opção 3",
      onClick: () => {
        console.log("Selecionei a opção 3");
      },
    },
    {
      label: "Opção 4",
      onClick: () => {
        console.log("Selecionei a opção 4");
      },
    },
    {
      label: "Opção 5",
      onClick: () => {
        console.log("Selecionei a opção 5");
      },
    },
  ];

  const actionOptionComplexTable: IoptionsToBasicMenu<
    [IRowComplexTableProps<IUser>]
  >[] = [
    {
      label: "Visualizar",
      onClick: (row) => {
        console.log("Visualizar = ", row);
      },
    },
    {
      label: "Editar",
      onClick: (row) => {
        console.log("Editar = ", row);
      },
    },
  ];

  const optionsToRadioField: IOptionToSysRadioField[] = [
    { label: "Opção 1", value: "option1" },
    { label: "Opção 2", value: "option2" },
    { label: "Opção 3", value: "option3" },
  ];

  const optionsToSelectField: IOptionToSysSelectField[] = [
    { label: "Opção 1", value: "option1" },
    { label: "Opção 2", value: "option2" },
    { label: "Opção 3", value: "option3" },
    { label: "Opção 4", value: "option4" },
    { label: "Opção 5", value: "option5" },
    { label: "Opção 6", value: "option6" },
    { label: "Opção 7", value: "option7" },
  ];

  console.log(valueForm);

  const handleLogin = async () => {
    try {
      const response = await api.post("/auth/login", {
        email: "adm@cefet.com",
        senha: "123456",
      });

      console.log("LOGIN = ", response);
      console.log("DATA = ", response.data);
      console.log("STATUS = ", response.status);
      console.log("HEADERS = ", response.headers);
    } catch (error) {
      console.log("ERROR = ", error);
    }
  };

  return (
    <Box
      sx={{
        padding: "40px 20px",
        display: "flex",
        flexDirection: "column",
        gap: "30px",
      }}
    >
      {/* <SysCoverLoading label="Carregando..." size="medium" /> */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          gap: "30px",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <IconTooltip
            title="Informe alguma coisa para o usuário aqui!"
            type="info"
            disableInteractive
          >
            <></>
          </IconTooltip>
          <IconTooltip
            title="Retire as possíveis dúvidas do usuário aqui!"
            type="help"
            disableInteractive
          >
            <></>
          </IconTooltip>
        </Box>
        <BasicMenu
          indexOfComponent="1"
          options={optionsToBasicMenu}
          sxMap={{
            menu: {
              "& .MuiPaper-root": {
                width: "133px",
              },
            },
          }}
        />
        <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <SysButton
            mode="primary"
            label="Primary"
            onClick={(
              event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
            ) => {
              showNotification({
                open: true,
                duration: 6000,
                type: "default",
                message: "Teste número 1",
              });
              console.log("Clicou no primary button!", event);
              handleLogin();
            }}
          />
          <SysButton
            mode="primary"
            label="Primary disabled"
            disabled
            onClick={(
              event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
            ) => {
              console.log("Clicou no primary button desabilitado!", event);
            }}
          />
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <SysButton
            mode="secondary"
            label="Secondary"
            onClick={(
              event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
            ) => {
              showNotification({
                open: true,
                duration: 6000,
                type: "error",
                message: "Teste número 2",
              });
              console.log("Clicou no secondary button!", event);
            }}
          />
          <SysButton
            mode="secondary"
            label="Secondary disabled"
            disabled
            onClick={(
              event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
            ) => {
              console.log("Clicou no secondary button desabilitado!", event);
            }}
          />
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <SysButton
            onClick={() => {
              DeleteDialog({
                showDialog,
                closeDialog,
                title: "Tem certeza que deseja excluir?",
                message: "Esta ação não poderá ser desfeita.",
                onDeleteConfirm: () => {
                  showNotification({
                    message: "Excluído com sucesso!",
                  });
                },
              });
            }}
            mode={"primary"}
            label={"Exibir diálogo de exclusão"}
          />
          <SysButton
            onClick={() => {
              ConfirmDialog({
                showDialog,
                closeDialog,
                title: "Confirmar cadastro",
                message:
                  "Tem certeza que deseja confirmar o cadastro dos dados preenchidos?",
                onConfirm: () => {
                  showNotification({
                    message: "Dados salvos!",
                  });
                },
              });
            }}
            label={"Exibir diálogo de confirmação"}
            mode={"primary"}
          />
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <SysButton
            mode="secondary"
            label="Icon"
            startIcon={<SysIcon name="add" />}
            onClick={(
              event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
            ) => {
              console.log("Clicou no secondary button com icon!", event);
            }}
          />
          <SysButton
            mode="link"
            label=" http://link"
            onClick={(
              event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
            ) => {
              console.log("Clicou no link button!", event);
            }}
          />
        </Box>
      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          gap: "30px",
          flexWrap: "wrap",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <SysToggleField
            label="Label toggleInput"
            name="toggleInput"
            msgchecked="Positivo"
            msgunchecked="Negativo"
            changeValue={handleBoolean}
            value={valueForm.toggleInput}
          />
          <SysToggleField
            label="Label toggleInput Disabled"
            name="toggleInput"
            msgchecked="Disabled"
            msgunchecked="Disabled"
            changeValue={handleBoolean}
            value={valueForm.toggleInput}
            disabled
          />
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            width: "300px",
          }}
        >
          <SysTextField
            label="Label textInput"
            name="textInput"
            placeholder="Digite o valor do textInput"
            value={valueForm.textInput}
            changeValue={handleChange}
            maxWidth="300px"
          />
          <SysTextField
            label="Label textInput Error"
            name="textInput"
            placeholder="Digite o valor do textInput"
            value={valueForm.textInput}
            changeValue={handleChange}
            maxWidth="300px"
            error
            msgError="É preciso digitar no mínimo 30 caracteres neste campo"
            showNumberCaracters
            maxLength={30}
          />
          <SysTextField
            label="Label textInput Disabled"
            name="textInput"
            placeholder="Digite o valor do textInput"
            value={valueForm.textInput}
            changeValue={handleChange}
            maxWidth="300px"
            disabled
          />
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            width: "420px",
          }}
        >
          <SysRadioField
            label="Label radioInput Check"
            name="radioInput"
            value={valueForm.radioInput}
            options={optionsToRadioField}
            changeValue={handleChange}
            maxWidth="420px"
            useCheckedIcon
          />
          <SysRadioField
            label="Label radioInput"
            name="radioInput"
            value={valueForm.radioInput}
            options={optionsToRadioField}
            changeValue={handleChange}
            maxWidth="420px"
          />
          <SysRadioField
            label="Label radioInput Disabled"
            name="radioInput"
            value={valueForm.radioInput}
            options={optionsToRadioField}
            changeValue={handleChange}
            maxWidth="420px"
            disabled
          />
        </Box>
      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          gap: "30px",
          flexWrap: "wrap",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            width: "300px",
          }}
        >
          <SysDatePicker
            label="Data de nascimento"
            value={valueForm.dateInput}
            changeValue={handleDateChange}
            maxWidth="300px"
            placeholder="Selecione uma data"
          />
          <SysDatePicker
            label="Data com erro"
            value={valueForm.dateInput}
            changeValue={handleDateChange}
            maxWidth="300px"
            error
            msgError="É necessário selecionar uma data válida"
          />
          <SysDatePicker
            label="Data desabilitada"
            value={valueForm.dateInput}
            changeValue={handleDateChange}
            maxWidth="300px"
            disabled
          />
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            width: "300px",
          }}
        >
          <SysSelectField
            label="Label SelectInput"
            options={optionsToSelectField}
            name="selectInput"
            value={valueForm.selectInput}
            changeValue={handleChange}
            maxWidth="300px"
          />
          <SysSelectField
            label="Label SelectInput erro"
            options={optionsToSelectField}
            name="selectInput"
            value={valueForm.selectInput}
            changeValue={handleChange}
            maxWidth="300px"
            error
            msgError="É necessário selecionar uma opção válida"
          />
          <SysSelectField
            label="Label SelectInput desabilitada"
            options={optionsToSelectField}
            name="selectInput"
            value={valueForm.selectInput}
            changeValue={handleChange}
            maxWidth="300px"
            disabled
          />
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            width: "300px",
          }}
        >
          <SysSelectMultipleField
            label="Label SelectMultipleInput"
            options={optionsToSelectField}
            name="selectMultipleInput"
            value={valueForm.selectMultipleInput}
            changeValue={handleChange}
            maxWidth="300px"
          />
          <SysSelectMultipleField
            label="Label SelectMultipleInput erro"
            options={optionsToSelectField}
            name="selectMultipleInput"
            value={valueForm.selectMultipleInput}
            changeValue={handleChange}
            maxWidth="300px"
            error
            msgError="É necessário selecionar uma opção válida"
          />
          <SysSelectMultipleField
            label="Label SelectMultipleInput desabilitada"
            options={optionsToSelectField}
            name="selectMultipleInput"
            value={valueForm.selectMultipleInput}
            changeValue={handleChange}
            maxWidth="300px"
            disabled
          />
        </Box>
      </Box>
      <Box sx={{ width: "100%" }}>
        <ComplexTable<IUser>
          data={users}
          loading={false}
          labelColumns={{
            nome: "Nome",
            cursoSigla: "Curso",
            email: "E-mail",
            tipo: "Permissão",
          }}
          widthColumns={{
            nome: "156px",
            cursoSigla: "156px",
            email: "156px",
            tipo: "140px",
          }}
          custonPageControl={{
            handlePageChange,
            paginationModel: page,
            totalItens: users.length,
            pageSizeOptions: [1, 3, 5],
          }}
          fieldsModifiedCell={["tipo"]}
          renderModifiedCell={(row, field) => {
            switch (field) {
              case "tipo": {
                return (
                  <Box
                    sx={{
                      background: (t) => t.palette.primary.light,
                      padding: `${sysSizing.spacingFixedXs} ${sysSizing.spacingFixedMd}`,
                      borderRadius: `${sysSizing.radiusXs}`,
                      maxWidth: "140px",
                      textAlign: "center",
                      textTransform: "capitalize",
                    }}
                    key={`tipoRender${row.index}`}
                  >
                    <Typography variant="caption2" color="primary.main">
                      {row[field].toLocaleLowerCase()}
                    </Typography>
                  </Box>
                );
              }
              default: {
                return null;
              }
            }
          }}
          onRowClick={(row) => console.log("Clicou em = ", row)}
          renderActions={actionOptionComplexTable}
          sxMap={{
            basicMenu: {
              menu: {
                "& .MuiPaper-root": {
                  width: "140px",
                },
              },
            },
          }}
        />
      </Box>
    </Box>
  );
};
