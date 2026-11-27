
import styles from "./Button.module.css";
const Button = ({
    children,
    type = "button",
    variant = "primary",
    size = "medium",
    icon,
    iconPosition = "right",
    loading = false,
    disabled = false,
    fullWidth = false,
    className = "",
    onClick,
    ...props

}) => {

    const buttonClass = [
        "btn",
        `btn-${variant}`,
        styles.button,
        styles[size],
        fullWidth ? styles.fullWidth : "",
        className
    ].filter(Boolean).join(" ");

    return (
        <button
            type={type}
            className={buttonClass}
            onClick={onClick}
            disabled={disabled || loading}
            {...props}
        >
            {loading ? (
                <span className={styles.loader}></span>
            ) : (
                <>
                    {icon && iconPosition === "left" && (
                        <span className={styles.icon}>{icon}</span>
                    )}
                    <span>{children}</span>
                    {icon && iconPosition === "right" && (
                        <span className={styles.icon}>{icon}</span>
                    )}
                </>
            )}
        </button>
    )
}
export default Button;