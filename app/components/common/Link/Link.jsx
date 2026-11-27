
import NextLink from "next/link";
import styles from "./Link.module.css";
const Link = ({
    href = "#",
    children,
    className = "",
    icon = null,
    variant = "default",
    iconPosition = "right",
    ...props

}) => {
    return (
        <NextLink
            href={href}
            className={`${styles.link} ${className} ${styles[variant] || ""}`}
            {...props}
        >
            {icon && iconPosition === "left" && (
                <span className={styles.icon}>{icon}</span>
            )}
            <span>{children}</span>
            {icon && iconPosition === "right" && (
                <span className={styles.icon}>{icon}</span>
            )}
        </NextLink>
    )

}
export default Link;