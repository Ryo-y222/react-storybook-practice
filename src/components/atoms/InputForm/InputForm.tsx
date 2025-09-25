import type { FC, ComponentProps } from "react";

import styles from "./style.module.css";

type InputFormProps = ComponentProps<"input">;

export const InputForm: FC<InputFormProps> = ({
  disabled = false,
  type = "text",
  value,
  placeholder,
  onChange,
  onKeyDown,
  className,
}) => (
    
  <input
    disabled={disabled}
    // className={styles.input}
    className={`${styles.input} ${className ?? ''}`}
    type={type}
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    onKeyDown={onKeyDown}
  />
);