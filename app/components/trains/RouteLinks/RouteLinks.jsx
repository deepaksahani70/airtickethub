// import Link from "next/link";
// import { RiArrowRightLine, RiTrainLine } from "react-icons/ri";
// import { routeLinks } from "../../../../lib/constants/trainData";
// import SectionHeading from "../../common/SectionHeading/SectionHeading";
// import styles from "./RouteLinks.module.css"

// const RouteLinks = () => {
//     return (
//         <section className={styles.section}>
//             <div className="container">
//                 <SectionHeading
//                     title="Frequently Searched Routes"
//                     subtitle="Pick a route and book your seat in a few clicks"
//                 />

//                 <ul className={styles.grid}>
//                     {routeLinks.map((route) => (
//                         <li key={route.id}>
//                             <Link
//                                 href={route.href}
//                                 className={styles.card}
//                                 aria-label={`Book trains from ${route.from} to ${route.to}`}
//                             >
//                                 <span className={styles.cities}>
//                                     {route.from}
//                                     <RiTrainLine aria-hidden="true" />
//                                     {route.to}
//                                 </span>

//                                 <span className={styles.bottom}>
//                                     <span className={styles.codes}>
//                                         {route.fromCode} - {route.toCode}
//                                     </span>
//                                     <span className={styles.cta}>
//                                         Book Now
//                                         <RiArrowRightLine />
//                                     </span>
//                                 </span>
//                             </Link>
//                         </li>
//                     ))}
//                 </ul>
//             </div>
//         </section>
//     );
// };

// export default RouteLinks;

import { RiTrainLine } from "react-icons/ri";
import { routeLinks } from "../../../../lib/constants/trainData";
import RouteLinkGrid from "../../common/RouteLinkGrid/RouteLinkGrid";

const RouteLinks = () => (
    <RouteLinkGrid
        title="Frequently Searched Routes"
        subtitle="Pick a route and book your seat in a few clicks"
        routes={routeLinks}
        icon={<RiTrainLine aria-hidden="true" />}
    />
);

export default RouteLinks;