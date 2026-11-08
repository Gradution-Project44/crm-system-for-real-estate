import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/UI/table";

const invoices = [
  {
    id: 1,
    name: "Alice Smith",
    occupation: "Software Engineer",
    employer: "Alpha Tech",
    email: "alice@example.com",
    location: "United States",
    lastaccess: "12/16/2021",
    salary: "$120,000",
  },
  {
    id: 2,
    name: "Bob Johnson",
    occupation: "Marketing Manager",
    employer: "Beta Corp",
    email: "bob@example.com",
    location: "Canada",
    lastaccess: "11/05/2021",
    salary: "$100,000",
  },
  {
    id: 3,
    name: "Charlie Brown",
    occupation: "Graphic Designer",
    employer: "Gamma Studios",
    email: "charlie@example.com",
    location: "United Kingdom",
    lastaccess: "09/20/2022",
    salary: "$75,000",
  },
  {
    id: 4,
    name: "Dora Emily",
    occupation: "HR Manager",
    employer: "Delta Corp",
    email: "dora@example.com",
    location: "Australia",
    lastaccess: "08/10/2020",
    salary: "$40,000",
  },
  {
    id: 5,
    name: "Ethan Hunt",
    occupation: "Secret Agent",
    employer: "Eagle Eye",
    email: "ethan@example.com",
    location: "India",
    lastaccess: "11/20/2021",
    salary: "$220,000",
  },
  {
    id: 6,
    name: "Fiona Brown",
    occupation: "Financial Analyst",
    employer: "Fox Finance",
    email: "fiona@example.com",
    location: "France",
    lastaccess: "07/05/2021",
    salary: "$150,000",
  },
  {
    id: 7,
    name: "George Wilson",
    occupation: "Project Manager",
    employer: "Gazelle Technologies",
    email: "george@example.com",
    location: "Brazil",
    lastaccess: "05/25/2021",
    salary: "$135,000",
  },
];

const headClass =
  "h-auto px-6 bg-[#F6F3EE] text-left text-xs font-semibold uppercase tracking-[0.04em] text-[#52625F]";

const cellClass =
  "px-6 py-3.5 border-t border-[#E4DED3] max-w-[260px] truncate text-[#15302D]";

// const actionBtnClass =
//   "h-8 px-3 rounded-lg border-[#E4DED3] bg-transparent text-[13px] font-semibold text-[#15302D]";

const DataTable = () => {
  return (
    <div className="w-full">
      <div className="bg-white border border-[#E4DED3] rounded-xl p-6 [&>div]:-mx-6">
        <Table className="w-full min-w-160 text-sm">
          <TableHeader>
            <TableRow className="border-0 hover:bg-transparent">
              <TableHead className={headClass}>ID</TableHead>
              <TableHead className={headClass}>Name</TableHead>
              <TableHead className={headClass}>Occupation</TableHead>
              <TableHead className={headClass}>Employer</TableHead>
              <TableHead className={headClass}>Email</TableHead>
              <TableHead className={headClass}>Location</TableHead>
              <TableHead className={headClass}>Last Access</TableHead>
              <TableHead className={headClass}>Salary</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((invoice) => (
              <TableRow
                key={invoice.id}
                className="border-0 hover:bg-[#F1ECE3]"
              >
                <TableCell className={cellClass}>{invoice.id}</TableCell>
                <TableCell className={cellClass}>
                  <span className="font-semibold text-[#0B4F4A]">
                    {invoice.name}
                  </span>
                </TableCell>
                <TableCell className={cellClass}>
                  {invoice.occupation}
                </TableCell>
                <TableCell className={cellClass}>{invoice.employer}</TableCell>
                <TableCell className={cellClass}>{invoice.email}</TableCell>
                <TableCell className={cellClass}>{invoice.location}</TableCell>
                <TableCell className={cellClass}>
                  {invoice.lastaccess}
                </TableCell>
                <TableCell className={cellClass}>{invoice.salary}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default DataTable;
