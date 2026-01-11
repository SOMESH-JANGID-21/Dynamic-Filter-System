import {
    MenuItem,
    Select,
    TextField,
    IconButton,
    Checkbox,
    FormControlLabel
} from "@mui/material";
import { FILTER_FIELDS } from "../../filtering/fields";
import { OPERATORS } from "../../filtering/operators";
import type { FilterCondition } from "../../types/filters";
import { Trash2 } from "lucide-react";

interface Props {
    filter: FilterCondition;
    onChange: (f: FilterCondition) => void;
    onRemove: () => void;
}

export function FilterRow({ filter, onChange, onRemove }: Props) {
    const field = FILTER_FIELDS.find(f => f.key === filter.field);

    const renderValueInput = () => {
        if (!field) return null;

        switch (field.type) {
            case "text":
                return (
                    <TextField
                        size="small"
                        value={filter.value}
                        onChange={e =>
                            onChange({ ...filter, value: e.target.value })
                        }
                    />
                );

            case "number":
                return (
                    <TextField
                        type="number"
                        size="small"
                        value={filter.value}
                        onChange={e =>
                            onChange({ ...filter, value: Number(e.target.value) })
                        }
                    />
                );

            case "currency":
                return (
                    <>
                        <TextField
                            type="number"
                            size="small"
                            placeholder="Min"
                            value={filter.value?.[0] ?? ""}
                            onChange={e =>
                                onChange({
                                    ...filter,
                                    value: [Number(e.target.value), filter.value?.[1]]
                                })
                            }
                        />
                        <TextField
                            type="number"
                            size="small"
                            placeholder="Max"
                            value={filter.value?.[1] ?? ""}
                            onChange={e =>
                                onChange({
                                    ...filter,
                                    value: [filter.value?.[0], Number(e.target.value)]
                                })
                            }
                        />
                    </>
                );

            case "date":
                return (
                    <>
                        <TextField
                            type="date"
                            size="small"
                            value={filter.value?.[0] ?? ""}
                            onChange={e =>
                                onChange({
                                    ...filter,
                                    value: [e.target.value, filter.value?.[1]]
                                })
                            }
                        />
                        <TextField
                            type="date"
                            size="small"
                            value={filter.value?.[1] ?? ""}
                            onChange={e =>
                                onChange({
                                    ...filter,
                                    value: [filter.value?.[0], e.target.value]
                                })
                            }
                        />
                    </>
                );

            case "singleSelect":
                return (
                    <Select
                        size="small"
                        value={filter.value}
                        onChange={e =>
                            onChange({ ...filter, value: e.target.value })
                        }
                    >
                        {field.options?.map(opt => (
                            <MenuItem key={opt} value={opt}>
                                {opt}
                            </MenuItem>
                        ))}
                    </Select>
                );

            case "multiSelect":
                return (
                    <Select
                        multiple
                        size="small"
                        value={filter.value || []}
                        onChange={e =>
                            onChange({ ...filter, value: e.target.value })
                        }
                        renderValue={(selected) => (selected as string[]).join(", ")}
                    >
                        {field.options?.map(opt => (
                            <MenuItem key={opt} value={opt}>
                                <Checkbox checked={filter.value?.includes(opt)} />
                                {opt}
                            </MenuItem>
                        ))}
                    </Select>
                );

            case "boolean":
                return (
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={Boolean(filter.value)}
                                onChange={e =>
                                    onChange({ ...filter, value: e.target.checked })
                                }
                            />
                        }
                        label="True"
                    />
                );

            default:
                return null;
        }
    };

    return (
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>

            <Select
                size="small"
                value={filter.field}
                onChange={e => {
                    const selected = FILTER_FIELDS.find(
                        f => f.key === e.target.value
                    )!;
                    const operators = OPERATORS[selected.type];
                    const firstOperator = operators?.[0]?.value || "";

                    const initialValue =
                        selected.type === "multiSelect"
                            ? []
                            : selected.type === "boolean"
                                ? false
                                : selected.type === "currency" || selected.type === "date"
                                    ? [null, null]
                                    : "";
                    onChange({
                        ...filter,
                        field: selected.key,
                        type: selected.type,
                        operator: firstOperator,
                        value: initialValue
                    });

                }}
            >
                {FILTER_FIELDS.map(f => (
                    <MenuItem key={f.key} value={f.key}>
                        {f.label}
                    </MenuItem>
                ))}
            </Select>

            <Select
                size="small"
                value={filter.operator}
                onChange={e =>
                    onChange({ ...filter, operator: e.target.value })
                }
            >
                {OPERATORS[field?.type || "text"].map(op => (
                    <MenuItem key={op.value} value={op.value}>
                        {op.label}
                    </MenuItem>
                ))}
            </Select>

            {renderValueInput()}

            <IconButton onClick={onRemove}>
                <Trash2 size={18} />
            </IconButton>
        </div>
    );
}
