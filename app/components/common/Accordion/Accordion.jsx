"use client";

import { Accordion as AccordionPrimitive } from "radix-ui";
import { RiAddLine } from "react-icons/ri";
import styles from "./Accordion.module.css";

const Accordion = ({
    items,
    allowMultiple = false,
    defaultOpen = 0,
    as: Heading = "h3",
    className = "",
}) => {
    const open =
        defaultOpen === null || defaultOpen === undefined
            ? []
            : Array.isArray(defaultOpen)
                ? defaultOpen
                : [defaultOpen];
    const values = open.map((index) => `item-${index}`);

    const rootProps = allowMultiple
        ? { type: "multiple", defaultValue: values }
        : { type: "single", collapsible: true, defaultValue: values[0] };
    return (
        <AccordionPrimitive.Root className={`${styles.accordion} ${className}`} {...rootProps}>
            {items.map((item, index) => (
                <AccordionPrimitive.Item
                    key={item.id ?? index}
                    value={`item-${index}`}
                    className={styles.item}>
                    <AccordionPrimitive.Header asChild>
                        <Heading className={styles.heading}>
                            <AccordionPrimitive.Trigger className={styles.trigger}>
                                <span className={styles.title}>{item.title}</span>
                                <span className={styles.icon} aria-hidden="true">
                                    <RiAddLine />
                                </span>
                            </AccordionPrimitive.Trigger>
                        </Heading>
                    </AccordionPrimitive.Header>
                    <AccordionPrimitive.Content className={styles.panel}>
                        <div className={styles.content}>{item.content}</div>
                    </AccordionPrimitive.Content>
                </AccordionPrimitive.Item>
            ))}
        </AccordionPrimitive.Root>
    );
};

export default Accordion;