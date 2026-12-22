import React from "react";
import styles from "@/designer/sidebar/style.module.css";
import SelectionDetails from "@/designer/sidebar/selection-details";

export default function Sidebar() {
  return (
    <div className={styles.sidebar}>
      <div className={styles.details}>
        <SelectionDetails/>
      </div>
      <div className={styles.inventory}>

      </div>
      <div className={styles.catalog}>

      </div>
    </div>
  )
}
