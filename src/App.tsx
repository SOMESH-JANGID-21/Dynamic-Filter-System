import { useMemo, useState } from "react";
import { FilterBuilder } from "./components/filters/FilterBuilder";
import { DataTable } from "./components/table/DataTable";
import { applyFilters } from "./filtering/applyFilters";
import data from "./data/employees.json";
import type { FilterCondition } from "./types/filters";
import { Box, Typography } from "@mui/material";

export default function App() {
  const [filters, setFilters] = useState<FilterCondition[]>([]);

  const filteredData = useMemo(
    () => applyFilters(data.employees, filters),
    [filters]
  );

  return (
    <Box
      sx={{
        backgroundColor: "#fff",
        minHeight: "100vh",
        minWidth: "100vw",
        padding: 2,
      }}
    >
      <Typography variant="h5" gutterBottom sx={{color:'#000000'}}>
        Dynamic Filter System
      </Typography>

      <FilterBuilder filters={filters} setFilters={setFilters} />

      <Typography sx={{ mt: 2, color: "gray" }}>
        Showing {filteredData.length} of {data.employees.length}
      </Typography>

      <DataTable data={filteredData} />
    </Box>
  );
}
