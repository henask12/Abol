const products = {
  eyebrow: "Our solutions",
  title: "One partner for every part of your business",
  subtitle:
    "From the stockroom to the classroom, pick the tools you need today and add more as you grow. And if it doesn't exist yet, we'll build it.",
  learn: "Learn more",
  popular: "Most popular",
  categories: {
    all: "All",
    operations: "Operations",
    finance: "Finance & people",
    industry: "Industries",
    digital: "Custom & digital",
  },
  custom: {
    title: "Don't see what you need?",
    text: "We design and build custom software around your exact workflow, from a simple internal tool to a full platform.",
    cta: "Tell us your idea",
  },
  items: [
    {
      id: "inventory",
      category: "operations",
      name: "Inventory Management",
      tagline: "Always know what you have and what to reorder.",
      description:
        "Track stock across shops and warehouses in real time, avoid stock-outs, and stop losing money to guesswork.",
      features: [
        "Real-time stock levels across locations",
        "Low-stock alerts and reorder suggestions",
        "Barcode scanning and batch tracking",
        "Supplier and purchase order management",
      ],
    },
    {
      id: "sales",
      category: "operations",
      name: "Sales & Point of Sale",
      tagline: "Sell faster in store and online, invoice in seconds.",
      description:
        "Run your counter, manage quotes, orders and invoices, and see exactly what's selling, all from one screen.",
      features: [
        "Fast point of sale for shops and counters",
        "Quotes, orders and invoices",
        "Payment tracking and outstanding balances",
        "Sales reports and dashboards",
      ],
    },
    {
      id: "crm",
      category: "operations",
      name: "Customer Relationship (CRM)",
      tagline: "Never lose track of a lead or a loyal customer.",
      description:
        "Keep every contact, conversation and deal in one place, and follow up at exactly the right moment.",
      features: [
        "Contact and company records",
        "Sales pipeline and deal tracking",
        "Follow-up reminders and tasks",
        "SMS and email campaigns",
      ],
    },
    {
      id: "accounting",
      category: "finance",
      name: "Accounting & Finance",
      tagline: "Know where every coin goes.",
      description:
        "Track income and expenses, manage bills and taxes, and get clear financial reports without spreadsheet headaches.",
      features: [
        "Income and expense tracking",
        "Bills, receipts and bank reconciliation",
        "Tax-ready reports",
        "Profit & loss and cash-flow dashboards",
      ],
    },
    {
      id: "hr",
      category: "finance",
      name: "HR & Payroll",
      tagline: "Happy teams, accurate pay, zero paperwork.",
      description:
        "Manage employee records, attendance, leave and payroll in one secure place.",
      features: [
        "Employee profiles and documents",
        "Attendance and leave management",
        "Automated payroll and payslips",
        "Performance reviews",
      ],
    },
    {
      id: "school",
      category: "industry",
      name: "School Management",
      tagline: "Less paperwork, more time for teaching.",
      description:
        "Handle admissions, attendance, grades, fees and parent communication on one secure platform for staff, students and families.",
      features: [
        "Student records and admissions",
        "Attendance, grades and report cards",
        "Fee collection and receipts",
        "Parent and teacher communication",
      ],
    },
    {
      id: "clinic",
      category: "industry",
      name: "Clinic & Pharmacy",
      tagline: "Spend time with patients, not paperwork.",
      description:
        "Appointments, patient records, prescriptions and pharmacy stock, connected and secure.",
      features: [
        "Appointment scheduling",
        "Electronic patient records",
        "Prescriptions and pharmacy stock",
        "Billing and insurance claims",
      ],
    },
    {
      id: "restaurant",
      category: "industry",
      name: "Restaurant & Hospitality",
      tagline: "From order to table, smoothly.",
      description:
        "Take orders, manage tables and kitchen tickets, and keep ingredient stock and costs under control.",
      features: [
        "Table and order management",
        "Kitchen display and tickets",
        "Menu and ingredient costing",
        "Daily sales and staff reports",
      ],
    },
    {
      id: "apps",
      category: "digital",
      name: "Custom Web & Mobile Apps",
      tagline: "Your idea, built properly.",
      description:
        "Websites, customer portals and mobile apps designed around your brand and connected to your systems.",
      features: [
        "Business websites and portals",
        "Android and iOS apps",
        "Integrations with your existing tools",
        "Ongoing hosting and maintenance",
      ],
    },
  ],
};

export type Products = typeof products;
export default products;
