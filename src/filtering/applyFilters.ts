import type { FilterCondition } from "../types/filters";


const getValue = (obj: any, path: string) =>
    path.split(".").reduce((acc, key) => acc?.[key], obj);

export function applyFilters<T>(
    data: T[],
    filters: FilterCondition[]
): T[] {
    return data.filter(item =>
        filters.every(filter => {
            const value = getValue(item, filter.field);
            const { operator, value: filterValue } = filter;

            if (value == null) return false;

            switch (operator) {
                case "equals":
                    return String(value).toLowerCase() ===
                        String(filterValue).toLowerCase();

                case "contains":
                    return String(value).toLowerCase().includes(
                        String(filterValue).toLowerCase()
                    );

                case "startsWith":
                    return String(value).toLowerCase().startsWith(
                        String(filterValue).toLowerCase()
                    );

                case "endsWith":
                    return String(value).toLowerCase().endsWith(
                        String(filterValue).toLowerCase()
                    );

                case "notContains":
                    return !String(value).toLowerCase().includes(
                        String(filterValue).toLowerCase()
                    );

                case "gt":
                    return value > filterValue;

                case "lt":
                    return value < filterValue;

                case "gte":
                    return value >= filterValue;

                case "lte":
                    return value <= filterValue;


                case "between": {
                    if (!filterValue || filterValue.length !== 2) return true;

                    const [min, max] = filterValue;

                    if (typeof value === "string") {
                        const time = new Date(value).getTime();
                        return (
                            time >= new Date(min).getTime() &&
                            time <= new Date(max).getTime()
                        );
                    }

                    return value >= min && value <= max;
                }

                case "is":
                    return value === filterValue;

                case "isNot":
                    return value !== filterValue;

                case "in":
                    return filterValue.some((v: any) => value.includes(v));

                case "notIn":
                    return !filterValue.some((v: any) => value.includes(v));

                default:
                    return true;
            }
        })
    );
}
