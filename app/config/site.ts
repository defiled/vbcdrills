// Global site configuration
// Change these values to update them throughout the app

export const siteConfig = {
    // Organization
    orgName: "VBC Dayton",
    orgFullName: "VBC Dayton Team",

    // Event Details
    eventName: "Practice with VBC Dayton @ Setters",
    eventNameShort: "VBC Dayton Practice",

    // Location
    venue: {
        name: "Setters",
        fullName: "Setters Volleyball Club",
        area: "Back Courts",
        city: "Dayton",
        state: "Ohio",
        // Full address for maps/directions
        address: "008 Gateway Dr, Dayton, OH 45404",
    },

    // Schedule
    schedule: {
        dayOfWeek: 3, // 0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, etc.
        dayName: "Wednesday",
        startTime: "6:00 PM",
        endTime: "9:00 PM",
        // For calendar events
        startHour: 18,
        endHour: 21,
    },

    // Pricing
    pricing: {
        preRegister: 15,
        walkIn: 20,
        currency: "$",
    },

    // Payment
    payment: {
        venmoHandle: "@VolleyballDrills", // Update this to your actual Venmo
        venmoDisplayName: "VBC Dayton Drills",
        venmoQRCode: null, // Add URL to QR code image when available
        paymentNote: "Include your name in the payment note",
    },

    // Contact
    contact: {
        adminEmails: ["waldorabie@gmail.com"],
        supportEmail: "waldorabie@gmail.com",
    },

    // Branding
    branding: {
        tagline: "Get better at beach",
        courtType: "sand", // 'court' or 'sand'
    },
} as const;

// Helper function to get full location string
export function getFullLocation(): string {
    const { venue } = siteConfig;
    return `${venue.fullName} - ${venue.area}, ${venue.city}, ${venue.state}`;
}

// Helper function to get schedule string
export function getScheduleString(): string {
    const { schedule } = siteConfig;
    return `Every ${schedule.dayName}, ${schedule.startTime} - ${schedule.endTime}`;
}

// Helper function to format price
export function formatPrice(amount: number): string {
    return `${siteConfig.pricing.currency}${amount}`;
}
