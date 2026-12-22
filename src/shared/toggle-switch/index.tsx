import React from "react";
import styles from "./toggle-switch.module.css";
import clsx from "clsx";

interface Props {
  id: string;
  checked: boolean;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  checkedLabel?: string;
  uncheckedLabel?: string;
  className?: string;
  disabled?: boolean;
}

export default function ToggleSwitch({
                                       id,
                                       checked,
                                       onChange,
                                       checkedLabel = "On",
                                       uncheckedLabel = "Off",
                                       className,
                                       disabled = false,
                                     }: Props) {
  return (
    <div className={clsx(styles.toggleSwitch, className)}>
      <input
        id={id}
        type="checkbox"
        className={styles.toggleSwitchInput}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
      />
      <label htmlFor={id} className={styles.toggleSwitchLabel}>
        <div className={styles.toggleSwitchSwitch}>
          <div className={styles.toggleSwitchThumb} />
          <span className={styles.toggleLabel}>{uncheckedLabel}</span>
          <span className={styles.toggleLabel}>{checkedLabel}</span>
        </div>
      </label>
    </div>
  );
};
