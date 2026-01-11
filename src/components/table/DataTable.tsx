import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography
} from "@mui/material";

export function DataTable({ data }: { data: any[] }) {
  if (!data.length) return <Typography>No results found</Typography>;

  return (
    <Table>
      <TableHead>
        <TableRow>
          {Object.keys(data[0]).map(key => (
            <TableCell key={key}>{key}</TableCell>
          ))}
        </TableRow>
      </TableHead>

      <TableBody>
        {data.map(row => (
          <TableRow key={row.id}>
            {Object.values(row).map((val, i) => (
              <TableCell key={i}>
                {typeof val === "object"
                  ? JSON.stringify(val)
                  : String(val)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
