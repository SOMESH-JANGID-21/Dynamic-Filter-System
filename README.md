# 🧩 Dynamic Filter System (Frontend Developer Assessment)

A reusable, type-safe **dynamic filtering system** built using **React 18 + TypeScript**.  
This project demonstrates scalable component architecture, client-side filtering logic, and real-world UI patterns.

---

## 🚀 Live Demo
(https://dynamic-filter-system-971oo0aea-someshjangid21s-projects.vercel.app/)

---

## 📌 Features

### Dynamic Filter Builder
- Add multiple filter conditions
- Remove individual filters
- Dynamic operator selection based on field type
- Context-aware input rendering
- Real-time table updates

### Multi-Type Filter Support

| Field Type | Operators | Input |
|-----------|----------|-------|
| Text | Equals, Contains, Starts With, Ends With, Does Not Contain | Text input |
| Number | Equals, >, <, ≥, ≤ | Number input |
| Date | Between | Date range picker |
| Currency | Between | Min / Max inputs |
| Single Select | Is, Is Not | Dropdown |
| Multi Select | In, Not In | Multi-select dropdown |
| Boolean | Is | Checkbox |

---

## 🧠 Filtering Logic

- AND logic between different filters
- OR logic within multi-select filters
- Case-insensitive string matching
- Numeric and date range filtering
- Array filtering (`IN / NOT IN`)
- Nested object filtering using dot notation  
  Example: `address.city`

---

## 🏗️ Project Structure

src/
├── components/
│ ├── filters/
│ │ ├── FilterBuilder.tsx
│ │ └── FilterRow.tsx
│ └── table/
│ └── DataTable.tsx
│
├── filtering/
│ ├── applyFilters.ts
│ ├── fields.ts
│ └── operators.ts
│
├── data/
│ └── employees.json
│
├── types/
│ └── filters.ts
│
├── App.tsx
└── main.tsx


---

## 🧩 Key Design Decisions

### Type Safety
- Strong TypeScript types for:
  - Filter conditions
  - Field definitions
  - Operators

### Reusable Architecture
- `FilterBuilder` manages filter state
- `FilterRow` renders dynamic filter UI
- `DataTable` displays filtered data

### Dynamic Input Rendering
Inputs are rendered based on selected field type:
- Text → TextField
- Date / Currency → Range inputs
- Multi Select → Checkbox dropdown
- Boolean → Toggle / Checkbox

---

## 📊 Sample Data

The project uses a local JSON dataset with **50+ records**, including:
- Text fields
- Numbers
- Dates
- Booleans
- Arrays
- Nested objects

Example:
```json
{
  "name": "Angela Turner",
  "salary": 94000,
  "skills": ["Wireframing", "User Testing"],
  "address": {
    "city": "Boulder",
    "state": "CO"
  }
}


👨‍💻 Author

Somesh Jangid
Frontend Developer
Email: someshjangid066@gmail.com

GitHub: https://github.com/SOMESH-JANGID-21