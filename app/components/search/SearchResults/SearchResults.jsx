"use client";

import { useMemo, useState } from "react";
import { Dialog } from "radix-ui";
import { RiCloseLine, RiFilter3Line } from "react-icons/ri";
import EmptyState from "../../common/EmptyState/EmptyState";
import FilterSidebar from "../FilterSidebar/FilterSidebar";
import ResultsAside from "../ResultsAside/ResultsAside";
import SortDropdown from "../SortDropdown/SortDropdown";
import {
    applyFilters,
    computeBounds,
    computeStats,
    countActive,
    createEmptyValues,
    normalizeValues,
    resolveGroups,
    sortItems,
} from "../../../../lib/utils/filterEngine";
import styles from "./SearchResults.module.css";

/*
  ONE results layout for flights, trains and hotels:
  [filters sidebar] [sort header + cards + show more] [aside offers]

  Props
    items          array from the service
    groups         filter config (see lib/constants/*Filters.js)
    sorts          [{ value, label, compare(a, b, values) }]
    defaultSort    value of the first sort
    initialValues  optional starting filters (e.g. ?type=luxury)
    priceOf(item)  price used for "from Rs" next to each option
    renderItem(item, values)  returns the card
    noun           "flights" | "trains" | "hotels"
    aside          array of blocks for <ResultsAside />
    notice         small info text above the list
    pageSize       cards per "Show more" click
  Remount with a new `key` when the search changes, so the state resets.
*/
const SearchResults = ({
    items,
    groups,
    sorts,
    defaultSort,
    initialValues,
    priceOf,
    renderItem,
    noun = "results",
    aside = [],
    notice,
    pageSize = 10,
}) => {
    const resolved = useMemo(() => resolveGroups(groups, items), [groups, items]);
    const bounds = useMemo(() => computeBounds(resolved, items), [resolved, items]);
    const stats = useMemo(() => computeStats(resolved, items, priceOf), [resolved, items, priceOf]);

    const [values, setValues] = useState(() => normalizeValues(resolved, bounds, initialValues));
    const [sortKey, setSortKey] = useState(defaultSort ?? sorts[0].value);
    const [visible, setVisible] = useState(pageSize);
    const [drawerOpen, setDrawerOpen] = useState(false);

    const activeSort = sorts.find((sort) => sort.value === sortKey) ?? sorts[0];
    const filtered = useMemo(() => applyFilters(items, resolved, values), [items, resolved, values]);
    const sorted = useMemo(() => sortItems(filtered, activeSort, values), [filtered, activeSort, values]);
    const shown = sorted.slice(0, visible);
    const activeCount = countActive(resolved, values);

    const update = (next) => {
        setValues(next);
        setVisible(pageSize);
    };

    const toggle = (groupId, value) => {
        const current = values[groupId] ?? [];
        update({
            ...values,
            [groupId]: current.includes(value) ? current.filter((item) => item !== value) : [...current, value],
        });
    };

    // slider moved to the full range = "no filter"
    const setRange = (groupId, next, limit) => {
        const isFull = next[0] <= limit.min && next[1] >= limit.max;
        update({ ...values, [groupId]: isFull ? null : next });
    };

    const clearAll = () => update(createEmptyValues(resolved));
    const sidebarProps = { groups: resolved, values, stats, bounds, onToggle: toggle, onRange: setRange, onClear: clearAll, activeCount };

    const header = (
        <div className={styles.header}>
            <p className={styles.count} aria-live="polite">
                {sorted.length === 0
                    ? `No ${noun} found`
                    : `Showing 1 - ${shown.length} of ${sorted.length} ${noun}`}
            </p>
            <div className={styles.tools}>
                <button type="button" className={styles.filterBtn} onClick={() => setDrawerOpen(true)}>
                    <RiFilter3Line size={18} />
                    Filters
                    {activeCount > 0 && <span className={styles.dot}>{activeCount}</span>}
                </button>
                <SortDropdown
                    options={sorts}
                    value={activeSort.value}
                    onChange={(next) => {
                        setSortKey(next);
                        setVisible(pageSize);
                    }}
                />
            </div>
        </div>
    );

    return (
        <section className={`container ${styles.layout} ${aside.length === 0 ? styles.noAside : ""}`}>
            <div className={styles.sidebar}>
                <FilterSidebar {...sidebarProps} />
            </div>

            <div className={styles.main}>
                {header}
                {notice && <p className={styles.notice}>{notice}</p>}

                {sorted.length === 0 ? (
                    <EmptyState
                        title={`No ${noun} match your filters`}
                        text="Try removing a few filters or widening the price range."
                        action={activeCount > 0 ? { label: "Clear all filters", onClick: clearAll } : undefined}
                    />
                ) : (
                    <>
                        <div className={styles.list}>{shown.map((item) => renderItem(item, values))}</div>
                        {visible < sorted.length && (
                            <button type="button" className={`btn btn-outline ${styles.more}`} onClick={() => setVisible((n) => n + pageSize)}>
                                Show more {noun} ({sorted.length - visible} left)
                            </button>
                        )}
                    </>
                )}
            </div>

            {aside.length > 0 && (
                <div className={styles.aside}>
                    <ResultsAside blocks={aside} />
                </div>
            )}

            {/* mobile filters drawer */}
            <Dialog.Root open={drawerOpen} onOpenChange={setDrawerOpen}>
                <Dialog.Portal>
                    <Dialog.Overlay className={styles.overlay} />
                    <Dialog.Content className={styles.drawer} aria-describedby={undefined}>
                        <div className={styles.drawerHead}>
                            <Dialog.Title className={styles.drawerTitle}>Filters</Dialog.Title>
                            <Dialog.Close className={styles.close} aria-label="Close filters">
                                <RiCloseLine size={22} />
                            </Dialog.Close>
                        </div>
                        <div className={styles.drawerBody}>
                            <FilterSidebar {...sidebarProps} bare />
                        </div>
                        <div className={styles.drawerFoot}>
                            <Dialog.Close className="btn btn-primary" style={{ width: "100%" }}>
                                Show {sorted.length} {noun}
                            </Dialog.Close>
                        </div>
                    </Dialog.Content>
                </Dialog.Portal>
            </Dialog.Root>
        </section>
    );
};

export default SearchResults;
