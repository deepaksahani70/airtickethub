// import Link from "next/link";
// import { RiSearchEyeLine } from "react-icons/ri";
// import styles from "./EmptyState.module.css";

// // Common "nothing found" box. action = { label, href } or { label, onClick }
// const EmptyState = ({ icon: Icon = RiSearchEyeLine, title, text, action }) => (
//     <div className={styles.box}>
//         <span className={styles.icon}>
//             <Icon size={30} />
//         </span>
//         <h3 className={styles.title}>{title}</h3>
//         {text && <p className={styles.text}>{text}</p>}
//         {action &&
//             (action.href ? (
//                 <Link href={action.href} className="btn btn-primary">
//                     {action.label}
//                 </Link>
//             ) : (
//                 <button type="button" className="btn btn-primary" onClick={action.onClick}>
//                     {action.label}
//                 </button>
//             ))}
//     </div>

// );
// export default EmptyState;

import Link from "next/link";
import { RiSearchEyeLine } from "react-icons/ri";
import styles from "./EmptyState.module.css";
// Common "nothing found" box. action = { label, href } or { label, onClick }
const EmptyState = ({ icon: Icon = RiSearchEyeLine, title, text, action }) => (
    <div className={styles.box}>
        <span className={styles.icon}>
            <Icon size={30} />
        </span>
        <h3 className={styles.title}>{title}</h3>
        {text && <p className={styles.text}>{text}</p>}
        {action &&
            (action.href ? (
                <Link href={action.href} className="btn btn-primary">
                    {action.label}
                </Link>
            ) : (
                <button type="button" className="btn btn-primary" onClick={action.onClick}>
                    {action.label}
                </button>
            ))}
    </div>
);
export default EmptyState;
