/*
  Generic filter + sort helpers shared by flights, trains and hotels.

  A filter GROUP looks like:
    { id, title, type: "checkbox", meta: "minPrice" | "count" | null,
      options: [{ value, label, test(item) }]  |  (items) => [...] }
    { id, title, type: "range", get(item), step }

  Selected values (one object for all groups):
    checkbox -> array of option values   (empty array = no filter)
    range    -> [min, max] or null        (null = no filter)
  Options inside one group are OR-ed, different groups are AND-ed.
*/

// Options can be computed from the data (e.g. the airlines that actually fly this route)
export const resolveGroups = (groups, items) =>
    groups.map((group) =>
        group.type === "checkbox" && typeof group.options === "function"
            ? { ...group, options: group.options(items) }
            : group
    );

// Lowest / highest value of every range group, rounded to the step
export const computeBounds = (groups, items) => {
    const bounds = {};
    if (items.length === 0) return bounds;

    groups.forEach((group) => {
        if (group.type !== "range") return;
        const numbers = items.map(group.get);
        const step = group.step ?? 1;
        const min = Math.floor(Math.min(...numbers) / step) * step;
        let max = Math.ceil(Math.max(...numbers) / step) * step;
        if (max === min) max = min + step;
        bounds[group.id] = { min, max, step };
    });
    return bounds;
};

// For every option: how many items match and the cheapest one (shown next to the checkbox)
export const computeStats = (groups, items, priceOf) => {
    const stats = {};
    groups.forEach((group) => {
        if (group.type !== "checkbox") return;
        stats[group.id] = {};
        group.options.forEach((option) => {
            const matching = items.filter(option.test);
            stats[group.id][option.value] = {
                count: matching.length,
                minPrice: matching.length && priceOf ? Math.min(...matching.map(priceOf)) : null,
            };
        });
    });
    return stats;
};

export const createEmptyValues = (groups) =>
    Object.fromEntries(groups.map((group) => [group.id, group.type === "range" ? null : []]));

// Start values (e.g. from the URL) -> clean values: drops unknown options, clamps ranges
export const normalizeValues = (groups, bounds, initial = {}) => {
    const values = createEmptyValues(groups);

    groups.forEach((group) => {
        const wanted = initial[group.id];
        if (!wanted) return;

        if (group.type === "range") {
            const limit = bounds[group.id];
            if (!limit || !Array.isArray(wanted)) return;
            const low = Math.max(wanted[0], limit.min);
            const high = Math.min(wanted[1], limit.max);
            values[group.id] = low === limit.min && high === limit.max ? null : [low, high];
        } else {
            const known = group.options.map((option) => option.value);
            values[group.id] = wanted.filter((value) => known.includes(value));
        }
    });
    return values;
};

export const applyFilters = (items, groups, values) =>
    items.filter((item) =>
        groups.every((group) => {
            const value = values[group.id];

            if (group.type === "range") {
                if (!value) return true;
                const number = group.get(item);
                return number >= value[0] && number <= value[1];
            }

            if (!value || value.length === 0) return true;
            return group.options.some((option) => value.includes(option.value) && option.test(item));
        })
    );

export const countActive = (groups, values) =>
    groups.reduce((total, group) => {
        const value = values[group.id];
        if (group.type === "range") return total + (value ? 1 : 0);
        return total + (value ? value.length : 0);
    }, 0);

// sortOption = { value, label, compare(a, b, values) }
export const sortItems = (items, sortOption, values) =>
    sortOption ? [...items].sort((a, b) => sortOption.compare(a, b, values)) : items;
