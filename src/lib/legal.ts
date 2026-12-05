export type LegalDocument = {
  slug: string;
  title: string;
  description: string;
  sections: { heading: string; body: string }[];
};

export const legalDocuments: LegalDocument[] = [
  {
    slug: "privacy",
    title: "Privacy Policy",
    description: "How My Personal Organizer handles account, cart, and order information.",
    sections: [
      {
        heading: "Information used by the store",
        body: "When you use the store, it may process account details supplied through Clerk, the items in your cart, and order details such as products, totals, and order status. The site also stores your light or dark theme choice in your browser. Do not enter payment details here; this storefront does not process payments.",
      },
      {
        heading: "How information is used",
        body: "Account and order information is used to provide sign-in, keep carts associated with accounts, display order history, and operate the catalog. Theme preference is used only to remember your display choice.",
      },
      {
        heading: "Service providers and retention",
        body: "Clerk provides authentication and MongoDB may store catalog, cart, order, and skills data when configured. Information is retained only as needed to operate the service and meet applicable obligations. Configure provider and retention details for your deployment before accepting real customer data.",
      },
      {
        heading: "Your choices",
        body: "You can change your theme at any time and clear its saved preference through your browser. For requests about account or order information, use the contact details provided by the store operator with your order or account.",
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of Service",
    description: "Terms for browsing and using the My Personal Organizer storefront.",
    sections: [
      {
        heading: "Storefront status",
        body: "This My Personal Organizer project is a catalog and storefront demonstration. It does not collect payment or confirm a paid purchase. Do not treat an order placed through this demonstration as a completed commercial transaction.",
      },
      {
        heading: "Catalog information",
        body: "Product descriptions, compatibility, availability, and pricing are provided for demonstration purposes and may be incomplete or inaccurate. Confirm fitment and all transaction details with the store operator before relying on them.",
      },
      {
        heading: "Accounts and acceptable use",
        body: "Keep your sign-in credentials secure and use the site lawfully. The store operator may restrict access to protect the service or its users.",
      },
      {
        heading: "Deployment-specific terms",
        body: "Before using this project for real sales, replace this draft with terms identifying the seller, governing law, warranty and liability rules, order acceptance process, and any mandatory consumer rights for the places where you do business.",
      },
    ],
  },
  {
    slug: "shipping",
    title: "Shipping Policy",
    description: "Shipping information for My Personal Organizer catalog orders.",
    sections: [
      {
        heading: "Demonstration project",
        body: "This project does not currently take payment or fulfill shipments. Orders placed in the demonstration are records for testing the account and order-history experience only.",
      },
      {
        heading: "When shipping is enabled",
        body: "Before offering real orders, publish the destinations served, carriers, shipping charges, processing times, delivery estimates, customs or import charges, and how customers can report a delayed or damaged shipment. Show applicable costs and estimates before purchase.",
      },
    ],
  },
  {
    slug: "returns",
    title: "Returns Policy",
    description: "Return and refund information for My Personal Organizer orders.",
    sections: [
      {
        heading: "Demonstration project",
        body: "This project does not currently take payment or fulfill commercial orders, so it cannot issue a purchase refund. Test orders are demonstration data.",
      },
      {
        heading: "When sales are enabled",
        body: "Before accepting payment, publish the return period, eligibility and condition requirements, exclusions, return-shipping responsibility, refund method and timing, and a working way to request a return. Any policy must preserve consumer rights that apply to the transaction.",
      },
    ],
  },
  {
    slug: "cookies",
    title: "Cookie Policy",
    description: "How browser storage and authentication support the storefront.",
    sections: [
      {
        heading: "Essential authentication storage",
        body: "Clerk may use cookies or similar storage to provide sign-in and maintain secure account sessions. These are needed for authentication features.",
      },
      {
        heading: "Theme preference",
        body: "The site stores your selected light or dark theme in local storage under the key my-personal-organizer-theme-v1. You can remove this value through your browser storage settings; the site will then use its light theme by default.",
      },
      {
        heading: "Analytics and advertising",
        body: "This project does not add analytics or advertising trackers. Update this notice and obtain any required consent before adding optional tracking tools to a deployment.",
      },
    ],
  },
];

export function getLegalDocument(slug: string) {
  return legalDocuments.find((document) => document.slug === slug);
}
