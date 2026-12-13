import type { UserRow } from "./users";

interface CsvColumn {
    header: string;
    key: keyof UserRow;
}

const CSV_COLUMNS: CsvColumn[] = [
    { header: "ID", key: "id" },
    { header: "First Name", key: "firstName" },
    { header: "Last Name", key: "lastName" },
    { header: "Email", key: "email" },
    { header: "Role", key: "role" },
    { header: "Status", key: "status" },
    { header: "Department", key: "department" },
    { header: "Hire Date", key: "hireDate" },
    { header: "Last Login", key: "lastLogin" },
    { header: "Login Count", key: "loginCount" },
    { header: "Two-Factor Enabled", key: "isTwoFactorEnabled" },
    { header: "Storage Used (MB)", key: "storageUsedMB" },
    { header: "Storage Limit (MB)", key: "storageLimitMB" },
    { header: "Notes", key: "notes" },
];

function escapeCsvField(value: UserRow[keyof UserRow]): string {
    return `"${String(value).replace(/"/g, '""')}"`;
}

export function downloadSelectedUsersCsv(users: UserRow[]): void {
    const header: string = CSV_COLUMNS.map((column: CsvColumn) => escapeCsvField(column.header)).join(",");
    const rows: string[] = users.map((user: UserRow) => CSV_COLUMNS.map((column: CsvColumn) => escapeCsvField(user[column.key])).join(","));
    const csv: string = `\uFEFF${[header, ...rows].join("\r\n")}`;
    const blob: Blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url: string = URL.createObjectURL(blob);
    const link: HTMLAnchorElement = document.createElement("a");

    link.href = url;
    link.download = "selected-users.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
