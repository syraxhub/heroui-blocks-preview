export interface BlockVariant {
  slug: string;
  label: string;
  path: string;
}

export interface BlockGroup {
  slug: string;
  label: string;
  variants: BlockVariant[];
}

export interface BlockCategory {
  slug: string;
  label: string;
  groups: BlockGroup[];
}

function toLabel(slug: string): string {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

const CATEGORY_LABELS: Record<string, string> = {
  ai: "AI",
  application: "Application",
  charts: "Charts",
  "e-commerce": "E-Commerce",
  marketing: "Marketing",
};

const rawBlocks: string[] = [
  // AI / Messages
  "ai/messages/assistant-message",
  "ai/messages/assistant-message-failed",
  "ai/messages/assistant-message-with-feedback",
  "ai/messages/conversation",
  "ai/messages/conversation-with-failed-message",
  "ai/messages/user-message",
  // AI / Playgrounds
  "ai/playgrounds/playground",
  // AI / Prompt Containers
  "ai/prompt-containers/prompt-container-empty",
  "ai/prompt-containers/prompt-container-empty-feature-cards-individual",
  "ai/prompt-containers/prompt-container-full-line-bottom-actions",
  "ai/prompt-containers/prompt-container-full-line-bottom-actions-large",
  "ai/prompt-containers/prompt-container-with-conversation",
  "ai/prompt-containers/prompt-container-with-failed-messages",
  "ai/prompt-containers/prompt-container-with-regenerate-button",
  "ai/prompt-containers/prompt-container-with-sidebar",
  "ai/prompt-containers/prompt-layout-with-recent-messages",
  "ai/prompt-containers/prompt-layout-with-recent-messages-and-conversations",
  // AI / Prompt Inputs
  "ai/prompt-inputs/basic-prompt-input",
  "ai/prompt-inputs/prompt-input-full-line",
  "ai/prompt-inputs/prompt-input-full-line-with-bottom-actions",
  "ai/prompt-inputs/prompt-input-full-line-with-bottom-actions-large",
  "ai/prompt-inputs/prompt-input-with-bottom-actions",
  "ai/prompt-inputs/prompt-input-with-character-count",
  "ai/prompt-inputs/prompt-input-with-enclosed-actions",
  "ai/prompt-inputs/prompt-input-with-regenerate-button",
  "ai/prompt-inputs/prompt-input-with-suggestions-above",
  "ai/prompt-inputs/prompt-input-with-uploaded-images",
  "ai/prompt-inputs/prompt-input-with-vertical-actions",
  // Application / Authentication
  "application/authentication/centered-login-with-animated-form",
  "application/authentication/centered-login-with-blurred-container",
  "application/authentication/centered-login-with-gradient-background",
  "application/authentication/centered-login-with-only-email",
  "application/authentication/centered-login-with-top-logo",
  "application/authentication/centered-login-with-two-steps",
  "application/authentication/centered-sign-up",
  "application/authentication/centered-sign-up-with-animated-form",
  "application/authentication/centered-sign-up-with-blurred-container",
  "application/authentication/centered-sign-up-with-gradient-background",
  "application/authentication/centered-sign-up-with-only-email",
  "application/authentication/centered-sign-up-with-top-logo",
  "application/authentication/centered-sign-up-with-two-steps",
  "application/authentication/left-login-with-image-background",
  "application/authentication/left-login-with-right-testimonial",
  "application/authentication/left-sign-up-with-image-background",
  "application/authentication/left-sign-up-with-right-testimonial",
  "application/authentication/right-login-with-image-background",
  "application/authentication/right-sign-up-with-image-background",
  "application/authentication/simple-login",
  "application/authentication/simple-login-without-background",
  "application/authentication/simple-login-without-social-buttons",
  "application/authentication/simple-sign-up",
  "application/authentication/simple-sign-up-without-background",
  // Application / Calendar
  "application/calendar/calendar-booking",
  "application/calendar/calendar-booking-confirmation",
  "application/calendar/calendar-booking-form",
  // Application / Cards
  "application/cards/account-details",
  "application/cards/actions-cards",
  "application/cards/card-fieldset",
  "application/cards/card-with-thumbnail",
  "application/cards/discount-card",
  "application/cards/dismissable-card",
  "application/cards/event-announcement",
  "application/cards/invite-member",
  "application/cards/marketplace-card",
  "application/cards/notifications-card",
  "application/cards/notifications-settings",
  "application/cards/onboarding-checklist-card",
  "application/cards/personal-details",
  "application/cards/security-settings",
  "application/cards/select-payment-method",
  "application/cards/select-plan",
  "application/cards/settings-tabs",
  "application/cards/spotlight-card",
  "application/cards/user-profile",
  "application/cards/user-profile-extended",
  // Application / Command Menus
  "application/command-menus/command-menu-with-categories",
  // Application / Feedbacks
  "application/feedbacks/feedback-rating",
  "application/feedbacks/feedback-textarea",
  "application/feedbacks/modal-feedback",
  "application/feedbacks/popover-feedback",
  // Application / Forms
  "application/forms/multi-step-wizard",
  // Application / Layouts
  "application/layouts/messaging-application",
  "application/layouts/settings-layout",
  // Application / Navbars
  "application/navbars/basic-navbar",
  "application/navbars/centered-items-navbar",
  "application/navbars/centered-navbar-menu",
  // Application / Navigation Headers
  "application/navigation-headers/basic-navigation-header",
  "application/navigation-headers/navigation-header-with-brand-colors",
  "application/navigation-headers/navigation-header-with-heading-cta",
  "application/navigation-headers/navigation-header-with-search-input",
  "application/navigation-headers/navigation-header-with-tabs",
  // Application / Scrolling Banners
  "application/scrolling-banners/brands-scrolling-banner",
  "application/scrolling-banners/brands-scrolling-banner-grid",
  "application/scrolling-banners/brands-scrolling-banner-vertical",
  "application/scrolling-banners/brands-scrolling-banner-with-two-rows",
  "application/scrolling-banners/testimonials-scrolling-banner",
  // Application / Sidebars
  "application/sidebars/basic-sidebar",
  "application/sidebars/sidebar-compact",
  "application/sidebars/sidebar-off-canvas",
  "application/sidebars/sidebar-off-canvas-responsive",
  "application/sidebars/sidebar-responsive",
  "application/sidebars/sidebar-with-account-and-workspace-switcher",
  "application/sidebars/sidebar-with-brand-colors",
  "application/sidebars/sidebar-with-chat-history",
  "application/sidebars/sidebar-with-compacted-items",
  "application/sidebars/sidebar-with-footer-actions",
  "application/sidebars/sidebar-with-gradient-background",
  "application/sidebars/sidebar-with-long-list",
  "application/sidebars/sidebar-with-nested-items",
  "application/sidebars/sidebar-with-pro-card",
  "application/sidebars/sidebar-with-search-input",
  "application/sidebars/sidebar-with-sections",
  "application/sidebars/sidebar-with-teams",
  "application/sidebars/sidebar-with-toggle-button",
  "application/sidebars/sidebar-with-user-avatar",
  // Application / Steppers
  "application/steppers/basic-stepper",
  "application/steppers/minimal-stepper",
  "application/steppers/simple-stepper",
  "application/steppers/vertical-collapsible-stepper-with-helpers",
  "application/steppers/vertical-splitted-stepper",
  "application/steppers/vertical-splitted-stepper-with-helpers",
  "application/steppers/vertical-stepper",
  // Application / Tables
  "application/tables/table-with-filters",
  // Charts / Bars and Circles
  "charts/bars-and-circles/bars-1",
  "charts/bars-and-circles/bars-2",
  "charts/bars-and-circles/bars-3",
  "charts/bars-and-circles/bars-4",
  "charts/bars-and-circles/circles-3",
  "charts/bars-and-circles/circles-4",
  "charts/bars-and-circles/circles-5",
  // Charts / Graphs
  "charts/graphs/graph-1",
  "charts/graphs/graph-2",
  // Charts / KPI Stats
  "charts/kpi-stats/kpi-stat-1",
  "charts/kpi-stats/kpi-stat-2",
  "charts/kpi-stats/kpi-stat-3",
  "charts/kpi-stats/kpi-stat-4",
  "charts/kpi-stats/kpi-stat-5",
  "charts/kpi-stats/kpi-stat-6",
  "charts/kpi-stats/kpi-stat-7",
  "charts/kpi-stats/kpi-stat-8",
  "charts/kpi-stats/kpi-stat-9",
  // E-Commerce / Checkouts
  "e-commerce/checkouts/multi-step-checkout",
  "e-commerce/checkouts/payment-checkout",
  "e-commerce/checkouts/single-column-checkout",
  "e-commerce/checkouts/two-columns-checkout",
  // E-Commerce / Filters
  "e-commerce/filters/booking-filters",
  "e-commerce/filters/color-filter",
  "e-commerce/filters/ecommerce-filters",
  "e-commerce/filters/ecommerce-filters-with-popover",
  "e-commerce/filters/ecommerce-filters-with-sidebar",
  "e-commerce/filters/pricing-filter",
  "e-commerce/filters/pricing-filter-faded",
  "e-commerce/filters/rating-filter",
  "e-commerce/filters/tag-group-filter",
  // E-Commerce / Product List
  "e-commerce/product-list/basic-product-list",
  "e-commerce/product-list/place-list-grid",
  "e-commerce/product-list/place-list-grid-loading-state",
  "e-commerce/product-list/product-list-grid",
  "e-commerce/product-list/product-list-with-available-colors",
  "e-commerce/product-list/product-list-with-popular-items",
  "e-commerce/product-list/product-list-with-popular-items-and-cta",
  "e-commerce/product-list/product-list-with-ratings",
  "e-commerce/product-list/product-list-without-wrapper",
  // E-Commerce / Product View
  "e-commerce/product-view/product-view-info",
  // E-Commerce / Reviews
  "e-commerce/reviews/review-comment-card",
  "e-commerce/reviews/reviews-with-modal-review",
  "e-commerce/reviews/reviews-with-search-and-sort",
  "e-commerce/reviews/reviews-with-summary-rating-card",
  "e-commerce/reviews/summary-rating-card",
  "e-commerce/reviews/two-columns-reviews",
  // Marketing / Banners
  "marketing/banners/basic-banner",
  "marketing/banners/between-justified-banner",
  "marketing/banners/brand-colors-banner",
  "marketing/banners/floating-at-bottom-and-centered-banner",
  "marketing/banners/floating-at-bottom-banner",
  "marketing/banners/floating-banner",
  "marketing/banners/gradient-banner",
  "marketing/banners/inverted-banner",
  // Marketing / Cookie Consents
  "marketing/cookie-consents/basic-cookie-consent",
  "marketing/cookie-consents/cookie-consent-at-bottom-center",
  "marketing/cookie-consents/cookie-consent-at-bottom-right-animated",
  "marketing/cookie-consents/cookie-consent-at-bottom-right-with-vertical-buttons",
  "marketing/cookie-consents/cookie-consent-with-full-width",
  "marketing/cookie-consents/fixed-at-bottom-minimal-cookie-consent",
  "marketing/cookie-consents/floating-at-bottom-minimal-cookie-consent",
  "marketing/cookie-consents/minimal-cookie-consent-with-brand-colors",
  // Marketing / FAQs
  "marketing/faqs/basic-faqs",
  "marketing/faqs/centered-faqs",
  "marketing/faqs/faqs-with-divider",
  "marketing/faqs/two-columns-faqs",
  // Marketing / Footers
  "marketing/footers/basic-footer-with-theme-switch",
  "marketing/footers/centered-footer-with-social-links",
  "marketing/footers/footer-with-columns",
  "marketing/footers/footer-with-columns-and-newsletter",
  // Marketing / Hero Sections
  "marketing/hero-sections/hero-section-basic",
  "marketing/hero-sections/hero-section-with-bottom-app-screenshot",
  "marketing/hero-sections/hero-section-with-bottom-app-skewed-screenshot",
  "marketing/hero-sections/hero-section-with-centered-navbar-and-bottom-app-screenshot",
  // Marketing / Pricing
  "marketing/pricing/basic-pricing",
  "marketing/pricing/pricing-with-blurred-background",
  "marketing/pricing/pricing-with-featured-tier",
  "marketing/pricing/pricing-with-featured-tier-filled",
  "marketing/pricing/pricing-with-most-popular-tier",
  "marketing/pricing/pricing-with-most-popular-tier-filled",
  "marketing/pricing/pricing-with-most-popular-tier-highlighted",
  "marketing/pricing/simple-pricing-selector",
  // Marketing / Pricing Comparison
  "marketing/pricing-comparison/basic-pricing-comparison",
  "marketing/pricing-comparison/pricing-comparison-with-blurred-background",
  "marketing/pricing-comparison/pricing-comparison-with-featured-tier",
  "marketing/pricing-comparison/pricing-comparison-with-featured-tier-filled",
  "marketing/pricing-comparison/pricing-comparison-with-highlighted-tier",
  "marketing/pricing-comparison/pricing-comparison-with-most-popular-tier",
  "marketing/pricing-comparison/pricing-comparison-with-most-popular-tier-soft",
  "marketing/pricing-comparison/pricing-comparison-with-sticky-header",
  // Marketing / Teams
  "marketing/teams/basic-team-page",
];

// Build structured data from the flat list
const categoryMap = new Map<string, Map<string, BlockVariant[]>>();

for (const blockPath of rawBlocks) {
  const [cat, sub, variant] = blockPath.split("/");
  if (!categoryMap.has(cat)) categoryMap.set(cat, new Map());
  const subMap = categoryMap.get(cat)!;
  if (!subMap.has(sub)) subMap.set(sub, []);
  subMap.get(sub)!.push({
    slug: variant,
    label: toLabel(variant),
    path: blockPath,
  });
}

export const blocksData: BlockCategory[] = Array.from(categoryMap.entries()).map(
  ([catSlug, subMap]) => ({
    slug: catSlug,
    label: CATEGORY_LABELS[catSlug] ?? toLabel(catSlug),
    groups: Array.from(subMap.entries()).map(([subSlug, variants]) => ({
      slug: subSlug,
      label: toLabel(subSlug),
      variants,
    })),
  })
);

export const allBlockPaths: string[] = rawBlocks;

export const firstBlockPath = rawBlocks[0];
