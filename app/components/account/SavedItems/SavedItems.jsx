"use client";

import { useEffect, useState } from "react";
import { RiAddLine, RiDeleteBinLine, RiMapPinLine, RiPencilLine } from "react-icons/ri";
import EmptyState from "../../common/EmptyState/EmptyState";
import { ADDRESSES as config } from "../../../../lib/constants/accountSections";
import { getSavedItems, saveSavedItems } from "../../../../lib/services/accountService";
import styles from "./SavedItems.module.css";

const kind = "addresses";
const Icon = RiMapPinLine;

// Saved Addresses page. Fields / texts come from lib/constants/accountSections.js
const SavedItems = () => {
    const [items, setItems] = useState(null); // null = still loading
    const [form, setForm] = useState(null); // null = form closed, object = open (has id when editing)
    const [errors, setErrors] = useState({});
    const [confirmId, setConfirmId] = useState("");

    useEffect(() => {
        getSavedItems(kind).then(setItems);
    }, []);

    const persist = async (next) => {
        setItems(next);
        await saveSavedItems(kind, next);
    };

    const open = (item) => {
        setErrors({});
        setForm(item ?? { ...Object.fromEntries(config.fields.filter((f) => f.type === "select").map((f) => [f.name, f.options[0]])) });
    };

    const visibleFields = form ? config.fields.filter((field) => !field.showIf || field.showIf(form)) : [];

    const submit = async (event) => {
        event.preventDefault();
        const found = {};
        visibleFields.forEach((field) => {
            const message = field.validate?.(form[field.name]);
            if (message) found[field.name] = message;
        });
        setErrors(found);
        if (Object.keys(found).length) return;

        // keep only the fields that are shown (e.g. a UPI item has no card fields)
        const clean = Object.fromEntries(visibleFields.map((field) => [field.name, String(form[field.name] ?? "").trim()]));
        const next = form.id
            ? items.map((item) => (item.id === form.id ? { ...clean, id: form.id } : item))
            : [...items, { ...clean, id: `${kind}-${Date.now()}` }];
        await persist(next);
        setForm(null);
    };

    const remove = async (id) => {
        if (confirmId !== id) return setConfirmId(id);
        setConfirmId("");
        await persist(items.filter((item) => item.id !== id));
    };

    if (items === null) return <div className={styles.card} aria-busy="true" />;

    return (
        <div className={styles.wrap}>
            <header className={styles.head}>
                <h2>{config.title}</h2>
                {!form && (
                    <button type="button" className="btn btn-primary" onClick={() => open()}>
                        <RiAddLine size={18} aria-hidden="true" /> {config.addLabel}
                    </button>
                )}
            </header>

            {form && (
                <form className={styles.form} onSubmit={submit} noValidate>
                    <h3>{form.id ? "Edit" : config.addLabel}</h3>
                    <div className={styles.fields}>
                        {visibleFields.map((field) => (
                            <label key={field.name} className={styles.field}>
                                {field.label}
                                {field.type === "select" ? (
                                    <select value={form[field.name] ?? ""} onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}>
                                        {field.options.map((option) => (
                                            <option key={option}>{option}</option>
                                        ))}
                                    </select>
                                ) : (
                                    <input
                                        type={field.type ?? "text"}
                                        inputMode={field.inputMode}
                                        maxLength={field.maxLength}
                                        value={form[field.name] ?? ""}
                                        onChange={(e) => setForm({ ...form, [field.name]: field.inputMode === "numeric" ? e.target.value.replace(/\D/g, "") : e.target.value })}
                                        aria-invalid={Boolean(errors[field.name])}
                                        max={field.type === "date" ? new Date().toISOString().slice(0, 10) : undefined}
                                    />
                                )}
                                {errors[field.name] && (
                                    <span className={styles.error} role="alert">
                                        {errors[field.name]}
                                    </span>
                                )}
                            </label>
                        ))}
                    </div>
                    <div className={styles.actions}>
                        <button type="submit" className="btn btn-primary">
                            Save
                        </button>
                        <button type="button" className="btn btn-outline" onClick={() => setForm(null)}>
                            Cancel
                        </button>
                    </div>
                </form>
            )}

            {items.length === 0 && !form ? (
                <EmptyState icon={Icon} title={config.empty.title} text={config.empty.text} action={{ label: config.addLabel, onClick: () => open() }} />
            ) : (
                <ul className={styles.list}>
                    {items.map((item) => {
                        const view = config.summary(item);
                        return (
                            <li key={item.id} className={styles.item}>
                                <span className={styles.icon}>
                                    <Icon size={22} aria-hidden="true" />
                                </span>
                                <div className={styles.body}>
                                    <strong>
                                        {view.title} <em>{view.chip}</em>
                                    </strong>
                                    {view.lines.map((line) => (
                                        <span key={line}>{line}</span>
                                    ))}
                                </div>
                                <div className={styles.rowActions}>
                                    <button type="button" onClick={() => open(item)} aria-label="Edit">
                                        <RiPencilLine size={18} />
                                    </button>
                                    <button type="button" className={confirmId === item.id ? styles.sure : ""} onClick={() => remove(item.id)} onBlur={() => setConfirmId("")} aria-label={confirmId === item.id ? "Confirm delete" : "Delete"}>
                                        {confirmId === item.id ? "Sure?" : <RiDeleteBinLine size={18} />}
                                    </button>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
};

export default SavedItems;