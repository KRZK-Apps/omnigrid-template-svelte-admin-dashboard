export type UserRole = "Admin" | "Editor" | "Viewer" | "Manager" | "Developer";
export type UserStatus = "Active" | "Inactive" | "Pending" | "Suspended";
export type Department = "Engineering" | "Marketing" | "Sales" | "HR" | "Finance" | "Operations" | "Design";

export interface UserRow {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    role: UserRole;
    status: UserStatus;
    department: Department;
    hireDate: string;
    lastLogin: string;
    loginCount: number;
    avatarUrl: string;
    isTwoFactorEnabled: boolean;
    storageUsedMB: number;
    storageLimitMB: number;
    notes: string;
}

export interface DashboardStats {
    totalUsers: number;
    activeUsers: number;
    inactiveUsers: number;
    pendingUsers: number;
    totalStorageUsedGB: number;
}

const FIRST_NAMES: string[] = [
    "James",
    "Mary",
    "Robert",
    "Patricia",
    "John",
    "Jennifer",
    "Michael",
    "Linda",
    "David",
    "Elizabeth",
    "William",
    "Barbara",
    "Richard",
    "Susan",
    "Joseph",
    "Jessica",
];

const LAST_NAMES: string[] = [
    "Smith",
    "Johnson",
    "Williams",
    "Brown",
    "Jones",
    "Garcia",
    "Miller",
    "Davis",
    "Wilson",
    "Taylor",
    "Anderson",
    "Thomas",
    "Jackson",
    "Martin",
    "Lee",
    "Thompson",
];

const ROLES: UserRole[] = ["Admin", "Editor", "Viewer", "Manager", "Developer"];
const STATUSES: UserStatus[] = ["Active", "Inactive", "Pending", "Suspended"];
const DEPARTMENTS: Department[] = ["Engineering", "Marketing", "Sales", "HR", "Finance", "Operations", "Design"];
const NOTES: string[] = [
    "Regular user, no issues reported.",
    "Frequent contributor to team projects.",
    "Requires additional training on new features.",
    "Key stakeholder for current initiatives.",
    "Recently promoted, adjusting to new responsibilities.",
    "Part-time contractor, limited access.",
    "Access review scheduled for next month.",
    "New hire - onboarding in progress.",
];
const STORAGE_LIMITS: number[] = [5120, 10240, 20480, 51200];

function createSeededRandom(initialSeed: number): () => number {
    let seed: number = initialSeed;
    return (): number => {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
    };
}

function randomElement<T>(items: T[], random: () => number): T {
    return items[Math.floor(random() * items.length)];
}

function randomInt(min: number, max: number, random: () => number): number {
    return Math.floor(random() * (max - min + 1)) + min;
}

function randomDate(start: Date, end: Date, random: () => number): string {
    const time: number = start.getTime() + random() * (end.getTime() - start.getTime());
    return new Date(time).toISOString().slice(0, 10);
}

function generateAvatarUrl(firstName: string, lastName: string): string {
    const seed: string = `${firstName.toLowerCase()}-${lastName.toLowerCase()}`;
    return `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`;
}

export async function generateUsers(count: number): Promise<UserRow[]> {
    await new Promise<void>((resolve) => window.setTimeout(resolve, 500));

    const users: UserRow[] = [];
    const now: Date = new Date("2026-01-01T00:00:00.000Z");
    const twoYearsAgo: Date = new Date(Date.UTC(now.getUTCFullYear() - 2, 0, 1));
    const oneYearAgo: Date = new Date(Date.UTC(now.getUTCFullYear() - 1, 0, 1));
    const random: () => number = createSeededRandom(42);

    for (let id: number = 1; id <= count; id += 1) {
        const firstName: string = randomElement(FIRST_NAMES, random);
        const lastName: string = randomElement(LAST_NAMES, random);
        const status: UserStatus = randomElement(STATUSES, random);
        const hireDate: string = randomDate(twoYearsAgo, oneYearAgo, random);
        const recentStart: Date = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

        users.push({
            id,
            firstName,
            lastName,
            email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${id}@company.com`,
            role: randomElement(ROLES, random),
            status,
            department: randomElement(DEPARTMENTS, random),
            hireDate,
            lastLogin: status === "Active" ? randomDate(recentStart, now, random) : randomDate(twoYearsAgo, oneYearAgo, random),
            loginCount: status === "Active" ? randomInt(10, 500, random) : randomInt(0, 50, random),
            avatarUrl: generateAvatarUrl(firstName, lastName),
            isTwoFactorEnabled: random() > 0.3,
            storageUsedMB: randomInt(100, 5000, random),
            storageLimitMB: randomElement(STORAGE_LIMITS, random),
            notes: randomElement(NOTES, random),
        });
    }

    return users;
}

export function calculateStats(users: UserRow[]): DashboardStats {
    const activeUsers: number = users.filter((user: UserRow) => user.status === "Active").length;
    const inactiveUsers: number = users.filter((user: UserRow) => user.status === "Inactive").length;
    const pendingUsers: number = users.filter((user: UserRow) => user.status === "Pending").length;
    const totalStorageMB: number = users.reduce((total: number, user: UserRow) => total + user.storageUsedMB, 0);

    return {
        totalUsers: users.length,
        activeUsers,
        inactiveUsers,
        pendingUsers,
        totalStorageUsedGB: Math.round((totalStorageMB / 1024) * 10) / 10,
    };
}
