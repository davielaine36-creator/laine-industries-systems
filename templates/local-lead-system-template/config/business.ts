// ----------------------------------------------------------------------------
// PER-CLIENT CUSTOMIZATION
// This is the one file you edit to rebrand the public site for a new client.
// Logo/colors/copy/services all flow from here. The data side is tied to the
// business row in Supabase via NEXT_PUBLIC_BUSINESS_ID.
// ----------------------------------------------------------------------------

export interface ServiceItem {
  title: string;
  description: string;
}

export interface BusinessConfig {
  name: string;
  tagline: string;
  phone: string;
  email: string;
  city: string;
  /** Brand colors as "R G B" strings (consumed by app/globals.css variables). */
  colors: {
    brand: string;
    brandDark: string;
    brandLight: string;
  };
  services: ServiceItem[];
  about: string;
}

export const business: BusinessConfig = {
  name: "Demo Pressure Washing Co.",
  tagline: "Driveways, decks, and exteriors — done right, on time.",
  phone: "(555) 123-4567",
  email: "hello@example.com",
  city: "Springfield",
  colors: {
    // "R G B" strings. Default is a teal accent tuned for the dark theme.
    brand: "20 184 166",
    brandDark: "13 148 136",
    brandLight: "19 78 74",
  },
  services: [
    {
      title: "Driveway & Concrete",
      description:
        "Remove years of dirt, oil, and grime from driveways, walkways, and patios.",
    },
    {
      title: "House & Siding Wash",
      description:
        "Gentle soft-washing that lifts mildew and restores your exterior safely.",
    },
    {
      title: "Decks & Fences",
      description:
        "Bring wood back to life and prep surfaces for sealing or staining.",
    },
    {
      title: "Commercial Exteriors",
      description:
        "Storefronts, lots, and dumpster pads kept clean on a schedule.",
    },
  ],
  about:
    "We're a local, owner-operated crew that treats every property like our own. " +
    "Fast quotes, honest pricing, and work we stand behind.",
};
