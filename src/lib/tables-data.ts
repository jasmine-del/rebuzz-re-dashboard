export type TableStatus = "Available" | "Occupied" | "Reserved" | "Needs Cleaning";
export type TableZone = "Indoor" | "Outdoor";

export interface RestaurantTable {
    id: string;
    name: string;
    status: TableStatus;
    capacity: number;
    seated?: number;         // current covers (guests actually seated)
    currentBill: number;
    seatedMinutes?: number;  // base elapsed minutes — ticks up live on the client
    waiter?: string;
    course?: string;         // e.g. "Ordering", "Mains", "Dessert", "Paying"
    zone: TableZone;
    attention?: boolean;     // surfaces an "A" flag + pulse (tied to an AI alert)
    position: { x: number; y: number }; // % center position on the floor canvas
    shape: "circle" | "square" | "rectangle";
}

export interface OrderItem {
    name: string;
    qty: number;
    price: number;                              // unit price
    state?: "served" | "preparing" | "new";    // live kitchen state
}

export interface MenuItem {
    name: string;
    price: number;
    category: string;
}

// Catalog used by "Update Items → Add item" in the tables grid view
export const menuItems: MenuItem[] = [
    // Bar
    { name: "Gorkha Ruby Lager pitcher", price: 1400, category: "Bar" },
    { name: "Gorkha Premium 650ml",      price: 600,  category: "Bar" },
    { name: "Tuborg 500ml draught",      price: 600,  category: "Bar" },
    { name: "House Wine",                price: 24.00, category: "Bar" },
    // Food
    { name: "Chicken Caesar Salad", price: 400,   category: "Food" },
    { name: "Caprese Salad",        price: 400,   category: "Food" },
    { name: "Beetroot Salad",       price: 400,   category: "Food" },
    { name: "Fried Rice",           price: 200,   category: "Food" },
    { name: "Chicken Momo",         price: 250,   category: "Food" },
    { name: "Veg Chowmein",         price: 180,   category: "Food" },
    { name: "Beef Burger",          price: 14.00, category: "Food" },
    { name: "Margherita Pizza",     price: 15.00, category: "Food" },
    { name: "Grilled Salmon",       price: 22.00, category: "Food" },
    { name: "Club Sandwich",        price: 13.50, category: "Food" },
    // Cafe
    { name: "Cappuccino",    price: 4.50, category: "Cafe" },
    { name: "Classic Latte", price: 4.50, category: "Cafe" },
    { name: "Cold Brew",     price: 5.00, category: "Cafe" },
    { name: "Espresso",      price: 2.50, category: "Cafe" },
    // Dessert
    { name: "Cheesecake", price: 7.00, category: "Dessert" },
    { name: "Tiramisu",   price: 9.00, category: "Dessert" },
    { name: "Brownie",    price: 8.00, category: "Dessert" },
];

export interface TableAISuggestion {
    id: string;
    tableId: string;
    type: "alert" | "upsell" | "optimize";
    title: string;
    message: string;
    priority: "high" | "medium" | "low";
}

export const floorPlanData: RestaurantTable[] = [
    // ── Indoor — top row (window 2-tops) ──────────────────────────────────
    { id: "T1", name: "1", status: "Occupied",       capacity: 2, seated: 2, currentBill: 45.50,  seatedMinutes: 45, waiter: "Emma",   course: "Mains",    zone: "Indoor", position: { x: 9,  y: 13 }, shape: "square" },
    { id: "T2", name: "2", status: "Available",      capacity: 2,            currentBill: 0,                                                                 zone: "Indoor", position: { x: 24, y: 13 }, shape: "square" },
    { id: "T3", name: "3", status: "Occupied",       capacity: 2, seated: 2, currentBill: 12.00,  seatedMinutes: 62, waiter: "Liam",   course: "Paying",   zone: "Indoor", attention: true, position: { x: 39, y: 13 }, shape: "square" },
    { id: "T4", name: "4", status: "Reserved",       capacity: 2,            currentBill: 0,                                            waiter: "Sophia",                    zone: "Indoor", position: { x: 61, y: 13 }, shape: "square" },
    { id: "T5", name: "5", status: "Occupied",       capacity: 4, seated: 3, currentBill: 88.00,  seatedMinutes: 22, waiter: "Aisha",  course: "Ordering", zone: "Indoor", position: { x: 78, y: 13 }, shape: "square" },

    // ── Indoor — left booths ──────────────────────────────────────────────
    { id: "B1", name: "6", status: "Occupied",       capacity: 4, seated: 4, currentBill: 110.00, seatedMinutes: 75, waiter: "Sophia", course: "Mains",    zone: "Indoor", position: { x: 10, y: 42 }, shape: "rectangle" },
    { id: "B2", name: "7", status: "Needs Cleaning", capacity: 4,            currentBill: 0,                                                                  zone: "Indoor", position: { x: 10, y: 68 }, shape: "rectangle" },

    // ── Indoor — center feature round ─────────────────────────────────────
    { id: "C1", name: "10", status: "Occupied",      capacity: 8, seated: 6, currentBill: 240.00, seatedMinutes: 38, waiter: "James",  course: "Dessert",  zone: "Indoor", attention: true, position: { x: 45, y: 48 }, shape: "circle" },

    // ── Indoor — right booths ─────────────────────────────────────────────
    { id: "R1", name: "11", status: "Occupied",      capacity: 6, seated: 5, currentBill: 85.00,  seatedMinutes: 30, waiter: "James",  course: "Ordering", zone: "Indoor", position: { x: 80, y: 42 }, shape: "rectangle" },
    { id: "R2", name: "12", status: "Available",     capacity: 6,            currentBill: 0,                                                                  zone: "Indoor", position: { x: 80, y: 68 }, shape: "rectangle" },

    // ── Indoor — bottom 2-tops ────────────────────────────────────────────
    { id: "T8", name: "8",  status: "Occupied",      capacity: 2, seated: 2, currentBill: 34.00,  seatedMinutes: 15, waiter: "Emma",   course: "Mains",    zone: "Indoor", position: { x: 30, y: 78 }, shape: "square" },
    { id: "T9", name: "9",  status: "Reserved",      capacity: 2,            currentBill: 0,                                            waiter: "Liam",                     zone: "Indoor", position: { x: 45, y: 82 }, shape: "square" },

    // ── Outdoor — garden ──────────────────────────────────────────────────
    { id: "G1", name: "13", status: "Occupied",      capacity: 4, seated: 4, currentBill: 64.00,  seatedMinutes: 55, waiter: "Emma",   course: "Dessert",  zone: "Outdoor", position: { x: 18, y: 28 }, shape: "circle" },
    { id: "G2", name: "14", status: "Needs Cleaning",capacity: 4,            currentBill: 0,                                                                  zone: "Outdoor", position: { x: 45, y: 28 }, shape: "circle" },
    { id: "G3", name: "15", status: "Occupied",      capacity: 2, seated: 2, currentBill: 28.00,  seatedMinutes: 12, waiter: "Aisha",  course: "Ordering", zone: "Outdoor", position: { x: 72, y: 28 }, shape: "square" },
    { id: "G4", name: "16", status: "Available",     capacity: 6,            currentBill: 0,                                                                  zone: "Outdoor", position: { x: 45, y: 68 }, shape: "circle" },
];

// Itemized open orders per table (line totals match each table's currentBill)
export const tableOrders: Record<string, OrderItem[]> = {
    T1: [
        { name: "Cappuccino",    qty: 2, price: 4.50,  state: "served" },
        { name: "Avocado Toast", qty: 1, price: 12.50, state: "served" },
        { name: "Eggs Benedict", qty: 1, price: 16.00, state: "served" },
        { name: "Orange Juice",  qty: 1, price: 8.00,  state: "served" },
    ],
    T3: [
        { name: "Cold Brew",       qty: 1, price: 5.00, state: "served" },
        { name: "Blueberry Muffin",qty: 1, price: 4.50, state: "served" },
        { name: "Espresso",        qty: 1, price: 2.50, state: "served" },
    ],
    T5: [
        { name: "Classic Latte",  qty: 3, price: 4.50,  state: "served" },
        { name: "Pancake Stack",  qty: 2, price: 12.50, state: "preparing" },
        { name: "Club Sandwich",  qty: 2, price: 13.50, state: "new" },
        { name: "Fresh Lemonade", qty: 3, price: 7.50,  state: "served" },
    ],
    B1: [
        { name: "Cappuccino",    qty: 4, price: 4.50,  state: "served" },
        { name: "Grilled Salmon",qty: 2, price: 22.00, state: "served" },
        { name: "Pasta Alfredo", qty: 2, price: 17.00, state: "served" },
        { name: "Cheesecake",    qty: 2, price: 7.00,  state: "preparing" },
    ],
    C1: [
        { name: "Classic Latte", qty: 6, price: 4.50,  state: "served" },
        { name: "Ribeye Steak",  qty: 3, price: 32.00, state: "served" },
        { name: "Roast Chicken", qty: 3, price: 22.00, state: "served" },
        { name: "Tiramisu",      qty: 3, price: 9.00,  state: "preparing" },
        { name: "House Wine",    qty: 1, price: 24.00, state: "served" },
    ],
    R1: [
        { name: "Flat White",   qty: 5, price: 4.50,  state: "served" },
        { name: "Beef Burger",  qty: 3, price: 14.00, state: "preparing" },
        { name: "Caesar Salad", qty: 1, price: 12.50, state: "new" },
        { name: "Brownie",      qty: 1, price: 8.00,  state: "new" },
    ],
    T8: [
        { name: "Cold Coffee",      qty: 2, price: 5.50,  state: "served" },
        { name: "Margherita Pizza", qty: 1, price: 15.00, state: "served" },
        { name: "Garlic Bread",     qty: 1, price: 8.00,  state: "served" },
    ],
    G1: [
        { name: "Iced Tea",      qty: 4, price: 4.50,  state: "served" },
        { name: "Fish & Chips",  qty: 2, price: 17.00, state: "served" },
        { name: "Ice Cream",     qty: 2, price: 6.00,  state: "preparing" },
    ],
    G3: [
        { name: "Latte",              qty: 2, price: 4.50, state: "served" },
        { name: "Croissant Sandwich", qty: 2, price: 9.50, state: "new" },
    ],
}

export const tableAISuggestions: TableAISuggestion[] = [
    {
        id: "s1",
        tableId: "C1",
        type: "alert",
        title: "Kitchen Delay Risk",
        message: "Table 10 (party of 6) has been on mains for 38 mins. Send James to check — dessert upsell window is closing.",
        priority: "high"
    },
    {
        id: "s2",
        tableId: "T3",
        type: "alert",
        title: "Ready to Pay",
        message: "Table 3 has been idle post-meal for 12 mins. Drop the check now to free the 2-top for the door queue.",
        priority: "high"
    },
    {
        id: "s3",
        tableId: "R1",
        type: "upsell",
        title: "Dessert Opportunity",
        message: "Table 11 just cleared mains and skews high-spend. Suggest the seasonal cheesecake + coffee round.",
        priority: "medium"
    },
    {
        id: "s4",
        tableId: "T4",
        type: "optimize",
        title: "Upcoming Reservation",
        message: "Table 4 is reserved for a VIP in 15 mins. Pre-set the 2-top and assign Sophia.",
        priority: "medium"
    },
    {
        id: "s5",
        tableId: "B2",
        type: "optimize",
        title: "Turn This Table",
        message: "Table 7 needs cleaning and a walk-in party of 4 is waiting. Bus it to reclaim ~$90/hr of seat value.",
        priority: "high"
    },
];
