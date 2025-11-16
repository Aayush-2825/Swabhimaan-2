"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const persons = [
  {
    name: "Soumanil Mukherjee",
    mobile: "+91 8448474038",
    email: "csraprnmc@gmail.com",
  },
  {
    name: "Soumanil Mukherjee",
    mobile: "+91 8448474038",
    email: "Soumanil2026@gmail.com",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white px-6 py-12">
      <div className="max-w-3xl mx-auto text-center space-y-6">
        <h1 className="text-3xl md:text-4xl font-semibold text-gray-800">
          Contact <span className="text-[#3e6548]">Support</span>
        </h1>
        <p className="text-gray-600">
          For any queries or assistance regarding Project Swabhimaan, please
          reach out to our support team.
        </p>
      </div>

      <div className="max-w-4xl mx-auto mt-10 bg-white border border-gray-200 shadow-md rounded-2xl overflow-hidden">
        <PersonTable />
      </div>
    </main>
  );
}

export function PersonTable() {
  return (
    <Table>
      <TableHeader className="bg-gray-50">
        <TableRow>
          <TableHead className="text-gray-800 font-semibold text-center">
            Name
          </TableHead>
          <TableHead className="text-gray-800 font-semibold text-center">
            Email
          </TableHead>
          <TableHead className="text-gray-800 font-semibold text-center">
            Phone Number
          </TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {persons.map((person, idx) => (
          <TableRow
            key={idx}
            className="hover:bg-gray-50 transition-colors duration-200"
          >
            <TableCell className="font-medium text-center text-gray-800">
              {person.name}
            </TableCell>
            <TableCell className="text-center">
              <a
                href={`mailto:${person.email}`}
                className="text-[#3e6548] hover:underline"
              >
                {person.email}
              </a>
            </TableCell>
            <TableCell className="text-center text-gray-700">
              <a href={`tel:${person.mobile}`} className="hover:underline">
                {person.mobile}
              </a>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
