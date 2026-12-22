import {useViewScope} from "@/designer/view-scope-context";
import {useInventory} from "@/designer/inventory-context";
import styles from "@/designer/views/style.module.css";
import React from "react";
import {idMatches} from "@/designer/types";

export default function Breadcrumbs() {
  const {inventory} = useInventory();
  const {viewScope, breadCrumbs, popViewScope} = useViewScope();
  let displayBreadcrumbs = breadCrumbs;
  let truncated = false;
  if (breadCrumbs.length > 5 && idMatches(breadCrumbs[breadCrumbs.length - 1], viewScope)) {
    displayBreadcrumbs = displayBreadcrumbs.slice(breadCrumbs.length - 5);
    truncated = true;
  }
  return (
    <div>
      {truncated && <span className={styles.breadcrumbSeparator}>... </span>}
      {displayBreadcrumbs.map((crumbId, index) => {
        const crumb = inventory.getItem(crumbId);
        if (!crumb) return null;
        const crumbText = crumb.label || JSON.stringify(crumb.id);
        return (
          <React.Fragment key={index}>
            <span className={styles.breadcrumbSeparator}> &rsaquo; </span>
            {
              idMatches(crumbId, viewScope) ? (
                <span className={styles.breadcrumbCurrent}>{crumbText}</span>
              ) : (
                <a className={styles.breadcrumbLink}
                   onClick={() => popViewScope(breadCrumbs.length - 1 - index)}
                >
                  {crumbText}
                </a>
              )
            }
          </React.Fragment>
        );
      })}
    </div>
  );
}
