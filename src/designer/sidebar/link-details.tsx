import {Link} from "@/designer/types";
import styles from "@/designer/sidebar/style.module.css";

type Props = {
  link: Link;
}

export default function LinkDetails({link}: Props) {
  return (
    <div className={styles.jsonDetails}>
      {JSON.stringify(link, null, 2)}
    </div>
  );
}
