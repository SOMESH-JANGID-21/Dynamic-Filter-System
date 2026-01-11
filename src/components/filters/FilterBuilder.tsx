import { Button } from "@mui/material";
import { FilterRow } from "./FilterRow";
import { nanoid } from "nanoid";
import type { FilterCondition } from "../../types/filters";

interface Props {
  filters: FilterCondition[];
  setFilters: React.Dispatch<React.SetStateAction<FilterCondition[]>>;
}

export function FilterBuilder({ filters, setFilters }: Props) {
  return (
    <>
      {filters.map(f => (
        <FilterRow
          key={f.id}
          filter={f}
          onChange={updated =>
            setFilters(fs =>
              fs.map(x => (x.id === f.id ? updated : x))
            )
          }
          onRemove={() =>
            setFilters(fs => fs.filter(x => x.id !== f.id))
          }
        />
      ))}

      <Button
        onClick={() =>
          setFilters(fs => [
            ...fs,
            {
              id: nanoid(),
              field: "name",
              type: "text",
              operator: "contains",
              value: ""
            }
          ])
        }
      >
        Add Filter
      </Button>
    </>
  );
}
