import React, { useState } from "react";

type EnumValue = string | number;
type EnumObject = Readonly<Record<string, EnumValue>>;

export interface ISchemaOption<TValue> {
  value: TValue;
  label: string;
  description?: string;
}

interface SchemaFieldOptions<TValue> {
  label?: string;
  placeholder?: string;
  optional?: boolean;
  options?: ISchemaOption<NonNullable<TValue>>[];
}

export type ISchemaForm<TValue = unknown> = SchemaFieldOptions<TValue> &
  (
    | { type: typeof String; defaultValue?: string }
    | { type: typeof Number; defaultValue?: number }
    | { type: typeof Boolean; defaultValue?: boolean }
    | { type: typeof Date; defaultValue?: Date }
    | { type: typeof Object; defaultValue?: Record<string, unknown> }
    | { type: typeof Array; defaultValue?: unknown[] }
    | { type: EnumObject; defaultValue?: EnumValue }
  );

type SchemaField<TValue, TDoc extends object> = ISchemaForm<TValue> & {
  defaultValue?: TValue;
  validationFunction?: (
    value: NonNullable<TValue>,
    doc: TDoc,
  ) => string | undefined;
};

export type ISchema<T extends object> = {
  [K in keyof T]-?: SchemaField<T[K], T>;
};

export type SysFormSubmitDoc<T extends object, TSchema extends ISchema<T>> = {
  [K in keyof T]-?: TSchema[K] extends { optional: false }
    ? NonNullable<T[K]>
    : NonNullable<T[K]> | null;
};

interface ISysForm<T extends object, TSchema extends ISchema<T>> {
  children: React.ReactNode;
  schema: TSchema;
  doc: T;
  onSubmit: (doc: SysFormSubmitDoc<T, TSchema>) => void | Promise<void>;
}

interface ISysFormChildProps {
  name?: string;
  type?: string;
  label?: string;
  placeholder?: string;
  options?: ISchemaOption<unknown>[];
  disabled?: boolean;
  error?: boolean;
  msgError?: string;
  children?: React.ReactNode;
}

function isEnumMember(value: unknown, enumType: EnumObject): boolean {
  return Object.keys(enumType).some((key) => {
    const member = enumType[key];

    // Enums numéricos também geram entradas inversas, como { 0: "NORMAL" }.
    const isReverseMapping =
      typeof member === "string" &&
      typeof enumType[member] === "number" &&
      String(enumType[member]) === key;

    return !isReverseMapping && member === value;
  });
}

function isFilled(value: unknown, type: ISchemaForm["type"]): boolean {
  if (typeof type === "object") {
    return isEnumMember(value, type);
  }

  switch (type) {
    case String:
      return typeof value === "string" && value.trim().length > 0;

    case Number:
      return typeof value === "number" && Number.isFinite(value);

    case Boolean:
      return typeof value === "boolean";

    case Date:
      return value instanceof Date && !Number.isNaN(value.getTime());

    case Array:
      return Array.isArray(value) && value.length > 0;

    case Object:
      return (
        value !== null &&
        typeof value === "object" &&
        !Array.isArray(value) &&
        !(value instanceof Date) &&
        Object.keys(value).length > 0
      );

    default:
      return false;
  }
}

export const SysForm = <T extends object, TSchema extends ISchema<T>>({
  children,
  schema,
  doc,
  onSubmit,
}: ISysForm<T, TSchema>) => {
  type FieldName = Extract<keyof T, string>;

  const [errors, setErrors] = useState<ReadonlyMap<string, string>>(
    () => new Map<string, string>(),
  );

  const fields: ISchema<T> = schema;
  const fieldNames = Object.keys(fields) as FieldName[];

  const hasEmptyRequiredField = fieldNames.some((name) => {
    const field = fields[name];

    return field.optional === false && !isFilled(doc[name], field.type);
  });

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (hasEmptyRequiredField) {
      return;
    }

    const submittedDoc = { ...doc };
    const nextErrors = new Map<string, string>();

    function validateField<K extends FieldName>(name: K) {
      const field: SchemaField<T[K], T> = fields[name];
      const currentValue = doc[name];

      const value =
        field.optional !== false && !isFilled(currentValue, field.type)
          ? (field.defaultValue ?? null)
          : currentValue;

      Object.assign(submittedDoc, { [name]: value });

      if (value === null || value === undefined) {
        return;
      }

      const message = field.validationFunction?.(value, doc);

      if (message !== undefined) {
        nextErrors.set(name, message);
      }
    }

    for (const name of fieldNames) {
      validateField(name);
    }

    setErrors(nextErrors);

    if (nextErrors.size === 0) {
      await onSubmit(submittedDoc as SysFormSubmitDoc<T, TSchema>);
    }
  };

  const processChildren = (nodes: React.ReactNode): React.ReactNode =>
    React.Children.map(nodes, (child) => {
      if (!React.isValidElement<ISysFormChildProps>(child)) {
        return child;
      }

      const { name, type, children: nestedChildren } = child.props;
      const props: Partial<ISysFormChildProps> = {};

      if (name && Object.prototype.hasOwnProperty.call(fields, name)) {
        const field = fields[name as FieldName];

        if (field.label !== undefined) {
          props.label = field.label;
        }

        if (field.placeholder !== undefined) {
          props.placeholder = field.placeholder;
        }

        if (field.options !== undefined) {
          props.options = field.options;
        }

        const message = errors.get(name);

        if (message !== undefined) {
          props.error = true;
          props.msgError = message;
        }
      }

      if (type === "submit" && hasEmptyRequiredField) {
        props.disabled = true;
      }

      if (nestedChildren !== undefined) {
        props.children = processChildren(nestedChildren);
      }

      return React.cloneElement(child, props);
    });

  return (
    <form noValidate onSubmit={handleSubmit}>
      {processChildren(children)}
    </form>
  );
};
