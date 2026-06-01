import type React from "react";

export const blockImports: Record<string, () => Promise<{ default: React.ComponentType }>> = {
  // AI / Messages
  "ai/messages/assistant-message": () => import("../blocks/ai/messages/assistant-message/App"),
  "ai/messages/assistant-message-failed": () => import("../blocks/ai/messages/assistant-message-failed/App"),
  "ai/messages/assistant-message-with-feedback": () => import("../blocks/ai/messages/assistant-message-with-feedback/App"),
  "ai/messages/conversation": () => import("../blocks/ai/messages/conversation/App"),
  "ai/messages/conversation-with-failed-message": () => import("../blocks/ai/messages/conversation-with-failed-message/App"),
  "ai/messages/user-message": () => import("../blocks/ai/messages/user-message/App"),

  // AI / Playgrounds
  "ai/playgrounds/playground": () => import("../blocks/ai/playgrounds/playground/App"),

  // AI / Prompt Containers
  "ai/prompt-containers/prompt-container-empty": () => import("../blocks/ai/prompt-containers/prompt-container-empty/App"),
  "ai/prompt-containers/prompt-container-empty-feature-cards-individual": () => import("../blocks/ai/prompt-containers/prompt-container-empty-feature-cards-individual/App"),
  "ai/prompt-containers/prompt-container-full-line-bottom-actions": () => import("../blocks/ai/prompt-containers/prompt-container-full-line-bottom-actions/App"),
  "ai/prompt-containers/prompt-container-full-line-bottom-actions-large": () => import("../blocks/ai/prompt-containers/prompt-container-full-line-bottom-actions-large/App"),
  "ai/prompt-containers/prompt-container-with-conversation": () => import("../blocks/ai/prompt-containers/prompt-container-with-conversation/App"),
  "ai/prompt-containers/prompt-container-with-failed-messages": () => import("../blocks/ai/prompt-containers/prompt-container-with-failed-messages/App"),
  "ai/prompt-containers/prompt-container-with-regenerate-button": () => import("../blocks/ai/prompt-containers/prompt-container-with-regenerate-button/App"),
  "ai/prompt-containers/prompt-container-with-sidebar": () => import("../blocks/ai/prompt-containers/prompt-container-with-sidebar/App"),
  "ai/prompt-containers/prompt-layout-with-recent-messages": () => import("../blocks/ai/prompt-containers/prompt-layout-with-recent-messages/App"),
  "ai/prompt-containers/prompt-layout-with-recent-messages-and-conversations": () => import("../blocks/ai/prompt-containers/prompt-layout-with-recent-messages-and-conversations/App"),

  // AI / Prompt Inputs
  "ai/prompt-inputs/basic-prompt-input": () => import("../blocks/ai/prompt-inputs/basic-prompt-input/App"),
  "ai/prompt-inputs/prompt-input-full-line": () => import("../blocks/ai/prompt-inputs/prompt-input-full-line/App"),
  "ai/prompt-inputs/prompt-input-full-line-with-bottom-actions": () => import("../blocks/ai/prompt-inputs/prompt-input-full-line-with-bottom-actions/App"),
  "ai/prompt-inputs/prompt-input-full-line-with-bottom-actions-large": () => import("../blocks/ai/prompt-inputs/prompt-input-full-line-with-bottom-actions-large/App"),
  "ai/prompt-inputs/prompt-input-with-bottom-actions": () => import("../blocks/ai/prompt-inputs/prompt-input-with-bottom-actions/App"),
  "ai/prompt-inputs/prompt-input-with-character-count": () => import("../blocks/ai/prompt-inputs/prompt-input-with-character-count/App"),
  "ai/prompt-inputs/prompt-input-with-enclosed-actions": () => import("../blocks/ai/prompt-inputs/prompt-input-with-enclosed-actions/App"),
  "ai/prompt-inputs/prompt-input-with-regenerate-button": () => import("../blocks/ai/prompt-inputs/prompt-input-with-regenerate-button/App"),
  "ai/prompt-inputs/prompt-input-with-suggestions-above": () => import("../blocks/ai/prompt-inputs/prompt-input-with-suggestions-above/App"),
  "ai/prompt-inputs/prompt-input-with-uploaded-images": () => import("../blocks/ai/prompt-inputs/prompt-input-with-uploaded-images/App"),
  "ai/prompt-inputs/prompt-input-with-vertical-actions": () => import("../blocks/ai/prompt-inputs/prompt-input-with-vertical-actions/App"),

  // Application / Authentication
  "application/authentication/centered-login-with-animated-form": () => import("../blocks/application/authentication/centered-login-with-animated-form/App"),
  "application/authentication/centered-login-with-blurred-container": () => import("../blocks/application/authentication/centered-login-with-blurred-container/App"),
  "application/authentication/centered-login-with-gradient-background": () => import("../blocks/application/authentication/centered-login-with-gradient-background/App"),
  "application/authentication/centered-login-with-only-email": () => import("../blocks/application/authentication/centered-login-with-only-email/App"),
  "application/authentication/centered-login-with-top-logo": () => import("../blocks/application/authentication/centered-login-with-top-logo/App"),
  "application/authentication/centered-login-with-two-steps": () => import("../blocks/application/authentication/centered-login-with-two-steps/App"),
  "application/authentication/centered-sign-up": () => import("../blocks/application/authentication/centered-sign-up/App"),
  "application/authentication/centered-sign-up-with-animated-form": () => import("../blocks/application/authentication/centered-sign-up-with-animated-form/App"),
  "application/authentication/centered-sign-up-with-blurred-container": () => import("../blocks/application/authentication/centered-sign-up-with-blurred-container/App"),
  "application/authentication/centered-sign-up-with-gradient-background": () => import("../blocks/application/authentication/centered-sign-up-with-gradient-background/App"),
  "application/authentication/centered-sign-up-with-only-email": () => import("../blocks/application/authentication/centered-sign-up-with-only-email/App"),
  "application/authentication/centered-sign-up-with-top-logo": () => import("../blocks/application/authentication/centered-sign-up-with-top-logo/App"),
  "application/authentication/centered-sign-up-with-two-steps": () => import("../blocks/application/authentication/centered-sign-up-with-two-steps/App"),
  "application/authentication/left-login-with-image-background": () => import("../blocks/application/authentication/left-login-with-image-background/App"),
  "application/authentication/left-login-with-right-testimonial": () => import("../blocks/application/authentication/left-login-with-right-testimonial/App"),
  "application/authentication/left-sign-up-with-image-background": () => import("../blocks/application/authentication/left-sign-up-with-image-background/App"),
  "application/authentication/left-sign-up-with-right-testimonial": () => import("../blocks/application/authentication/left-sign-up-with-right-testimonial/App"),
  "application/authentication/right-login-with-image-background": () => import("../blocks/application/authentication/right-login-with-image-background/App"),
  "application/authentication/right-sign-up-with-image-background": () => import("../blocks/application/authentication/right-sign-up-with-image-background/App"),
  "application/authentication/simple-login": () => import("../blocks/application/authentication/simple-login/App"),
  "application/authentication/simple-login-without-background": () => import("../blocks/application/authentication/simple-login-without-background/App"),
  "application/authentication/simple-login-without-social-buttons": () => import("../blocks/application/authentication/simple-login-without-social-buttons/App"),
  "application/authentication/simple-sign-up": () => import("../blocks/application/authentication/simple-sign-up/App"),
  "application/authentication/simple-sign-up-without-background": () => import("../blocks/application/authentication/simple-sign-up-without-background/App"),

  // Application / Calendar
  "application/calendar/calendar-booking": () => import("../blocks/application/calendar/calendar-booking/App"),
  "application/calendar/calendar-booking-confirmation": () => import("../blocks/application/calendar/calendar-booking-confirmation/App"),
  "application/calendar/calendar-booking-form": () => import("../blocks/application/calendar/calendar-booking-form/App"),

  // Application / Cards
  "application/cards/account-details": () => import("../blocks/application/cards/account-details/App"),
  "application/cards/actions-cards": () => import("../blocks/application/cards/actions-cards/App"),
  "application/cards/card-fieldset": () => import("../blocks/application/cards/card-fieldset/App"),
  "application/cards/card-with-thumbnail": () => import("../blocks/application/cards/card-with-thumbnail/App"),
  "application/cards/discount-card": () => import("../blocks/application/cards/discount-card/App"),
  "application/cards/dismissable-card": () => import("../blocks/application/cards/dismissable-card/App"),
  "application/cards/event-announcement": () => import("../blocks/application/cards/event-announcement/App"),
  "application/cards/invite-member": () => import("../blocks/application/cards/invite-member/App"),
  "application/cards/marketplace-card": () => import("../blocks/application/cards/marketplace-card/App"),
  "application/cards/notifications-card": () => import("../blocks/application/cards/notifications-card/App"),
  "application/cards/notifications-settings": () => import("../blocks/application/cards/notifications-settings/App"),
  "application/cards/onboarding-checklist-card": () => import("../blocks/application/cards/onboarding-checklist-card/App"),
  "application/cards/personal-details": () => import("../blocks/application/cards/personal-details/App"),
  "application/cards/security-settings": () => import("../blocks/application/cards/security-settings/App"),
  "application/cards/select-payment-method": () => import("../blocks/application/cards/select-payment-method/App"),
  "application/cards/select-plan": () => import("../blocks/application/cards/select-plan/App"),
  "application/cards/settings-tabs": () => import("../blocks/application/cards/settings-tabs/App"),
  "application/cards/spotlight-card": () => import("../blocks/application/cards/spotlight-card/App"),
  "application/cards/user-profile": () => import("../blocks/application/cards/user-profile/App"),
  "application/cards/user-profile-extended": () => import("../blocks/application/cards/user-profile-extended/App"),

  // Application / Command Menus
  "application/command-menus/command-menu-with-categories": () => import("../blocks/application/command-menus/command-menu-with-categories/App"),

  // Application / Feedbacks
  "application/feedbacks/feedback-rating": () => import("../blocks/application/feedbacks/feedback-rating/App"),
  "application/feedbacks/feedback-textarea": () => import("../blocks/application/feedbacks/feedback-textarea/App"),
  "application/feedbacks/modal-feedback": () => import("../blocks/application/feedbacks/modal-feedback/App"),
  "application/feedbacks/popover-feedback": () => import("../blocks/application/feedbacks/popover-feedback/App"),

  // Application / Forms
  "application/forms/multi-step-wizard": () => import("../blocks/application/forms/multi-step-wizard/App"),

  // Application / Layouts
  "application/layouts/messaging-application": () => import("../blocks/application/layouts/messaging-application/App"),
  "application/layouts/settings-layout": () => import("../blocks/application/layouts/settings-layout/App"),

  // Application / Navbars
  "application/navbars/basic-navbar": () => import("../blocks/application/navbars/basic-navbar/App"),
  "application/navbars/centered-items-navbar": () => import("../blocks/application/navbars/centered-items-navbar/App"),
  "application/navbars/centered-navbar-menu": () => import("../blocks/application/navbars/centered-navbar-menu/App"),

  // Application / Navigation Headers
  "application/navigation-headers/basic-navigation-header": () => import("../blocks/application/navigation-headers/basic-navigation-header/App"),
  "application/navigation-headers/navigation-header-with-brand-colors": () => import("../blocks/application/navigation-headers/navigation-header-with-brand-colors/App"),
  "application/navigation-headers/navigation-header-with-heading-cta": () => import("../blocks/application/navigation-headers/navigation-header-with-heading-cta/App"),
  "application/navigation-headers/navigation-header-with-search-input": () => import("../blocks/application/navigation-headers/navigation-header-with-search-input/App"),
  "application/navigation-headers/navigation-header-with-tabs": () => import("../blocks/application/navigation-headers/navigation-header-with-tabs/App"),

  // Application / Scrolling Banners
  "application/scrolling-banners/brands-scrolling-banner": () => import("../blocks/application/scrolling-banners/brands-scrolling-banner/App"),
  "application/scrolling-banners/brands-scrolling-banner-grid": () => import("../blocks/application/scrolling-banners/brands-scrolling-banner-grid/App"),
  "application/scrolling-banners/brands-scrolling-banner-vertical": () => import("../blocks/application/scrolling-banners/brands-scrolling-banner-vertical/App"),
  "application/scrolling-banners/brands-scrolling-banner-with-two-rows": () => import("../blocks/application/scrolling-banners/brands-scrolling-banner-with-two-rows/App"),
  "application/scrolling-banners/testimonials-scrolling-banner": () => import("../blocks/application/scrolling-banners/testimonials-scrolling-banner/App"),

  // Application / Sidebars
  "application/sidebars/basic-sidebar": () => import("../blocks/application/sidebars/basic-sidebar/App"),
  "application/sidebars/sidebar-compact": () => import("../blocks/application/sidebars/sidebar-compact/App"),
  "application/sidebars/sidebar-off-canvas": () => import("../blocks/application/sidebars/sidebar-off-canvas/App"),
  "application/sidebars/sidebar-off-canvas-responsive": () => import("../blocks/application/sidebars/sidebar-off-canvas-responsive/App"),
  "application/sidebars/sidebar-responsive": () => import("../blocks/application/sidebars/sidebar-responsive/App"),
  "application/sidebars/sidebar-with-account-and-workspace-switcher": () => import("../blocks/application/sidebars/sidebar-with-account-and-workspace-switcher/App"),
  "application/sidebars/sidebar-with-brand-colors": () => import("../blocks/application/sidebars/sidebar-with-brand-colors/App"),
  "application/sidebars/sidebar-with-chat-history": () => import("../blocks/application/sidebars/sidebar-with-chat-history/App"),
  "application/sidebars/sidebar-with-compacted-items": () => import("../blocks/application/sidebars/sidebar-with-compacted-items/App"),
  "application/sidebars/sidebar-with-footer-actions": () => import("../blocks/application/sidebars/sidebar-with-footer-actions/App"),
  "application/sidebars/sidebar-with-gradient-background": () => import("../blocks/application/sidebars/sidebar-with-gradient-background/App"),
  "application/sidebars/sidebar-with-long-list": () => import("../blocks/application/sidebars/sidebar-with-long-list/App"),
  "application/sidebars/sidebar-with-nested-items": () => import("../blocks/application/sidebars/sidebar-with-nested-items/App"),
  "application/sidebars/sidebar-with-pro-card": () => import("../blocks/application/sidebars/sidebar-with-pro-card/App"),
  "application/sidebars/sidebar-with-search-input": () => import("../blocks/application/sidebars/sidebar-with-search-input/App"),
  "application/sidebars/sidebar-with-sections": () => import("../blocks/application/sidebars/sidebar-with-sections/App"),
  "application/sidebars/sidebar-with-teams": () => import("../blocks/application/sidebars/sidebar-with-teams/App"),
  "application/sidebars/sidebar-with-toggle-button": () => import("../blocks/application/sidebars/sidebar-with-toggle-button/App"),
  "application/sidebars/sidebar-with-user-avatar": () => import("../blocks/application/sidebars/sidebar-with-user-avatar/App"),

  // Application / Steppers
  "application/steppers/basic-stepper": () => import("../blocks/application/steppers/basic-stepper/App"),
  "application/steppers/minimal-stepper": () => import("../blocks/application/steppers/minimal-stepper/App"),
  "application/steppers/simple-stepper": () => import("../blocks/application/steppers/simple-stepper/App"),
  "application/steppers/vertical-collapsible-stepper-with-helpers": () => import("../blocks/application/steppers/vertical-collapsible-stepper-with-helpers/App"),
  "application/steppers/vertical-splitted-stepper": () => import("../blocks/application/steppers/vertical-splitted-stepper/App"),
  "application/steppers/vertical-splitted-stepper-with-helpers": () => import("../blocks/application/steppers/vertical-splitted-stepper-with-helpers/App"),
  "application/steppers/vertical-stepper": () => import("../blocks/application/steppers/vertical-stepper/App"),

  // Application / Tables
  "application/tables/table-with-filters": () => import("../blocks/application/tables/table-with-filters/App"),

  // Charts / Bars and Circles
  "charts/bars-and-circles/bars-1": () => import("../blocks/charts/bars-and-circles/bars-1/App"),
  "charts/bars-and-circles/bars-2": () => import("../blocks/charts/bars-and-circles/bars-2/App"),
  "charts/bars-and-circles/bars-3": () => import("../blocks/charts/bars-and-circles/bars-3/App"),
  "charts/bars-and-circles/bars-4": () => import("../blocks/charts/bars-and-circles/bars-4/App"),
  "charts/bars-and-circles/circles-3": () => import("../blocks/charts/bars-and-circles/circles-3/App"),
  "charts/bars-and-circles/circles-4": () => import("../blocks/charts/bars-and-circles/circles-4/App"),
  "charts/bars-and-circles/circles-5": () => import("../blocks/charts/bars-and-circles/circles-5/App"),

  // Charts / Graphs
  "charts/graphs/graph-1": () => import("../blocks/charts/graphs/graph-1/App"),
  "charts/graphs/graph-2": () => import("../blocks/charts/graphs/graph-2/App"),

  // Charts / KPI Stats
  "charts/kpi-stats/kpi-stat-1": () => import("../blocks/charts/kpi-stats/kpi-stat-1/App"),
  "charts/kpi-stats/kpi-stat-2": () => import("../blocks/charts/kpi-stats/kpi-stat-2/App"),
  "charts/kpi-stats/kpi-stat-3": () => import("../blocks/charts/kpi-stats/kpi-stat-3/App"),
  "charts/kpi-stats/kpi-stat-4": () => import("../blocks/charts/kpi-stats/kpi-stat-4/App"),
  "charts/kpi-stats/kpi-stat-5": () => import("../blocks/charts/kpi-stats/kpi-stat-5/App"),
  "charts/kpi-stats/kpi-stat-6": () => import("../blocks/charts/kpi-stats/kpi-stat-6/App"),
  "charts/kpi-stats/kpi-stat-7": () => import("../blocks/charts/kpi-stats/kpi-stat-7/App"),
  "charts/kpi-stats/kpi-stat-8": () => import("../blocks/charts/kpi-stats/kpi-stat-8/App"),
  "charts/kpi-stats/kpi-stat-9": () => import("../blocks/charts/kpi-stats/kpi-stat-9/App"),

  // E-Commerce / Checkouts
  "e-commerce/checkouts/multi-step-checkout": () => import("../blocks/e-commerce/checkouts/multi-step-checkout/App"),
  "e-commerce/checkouts/payment-checkout": () => import("../blocks/e-commerce/checkouts/payment-checkout/App"),
  "e-commerce/checkouts/single-column-checkout": () => import("../blocks/e-commerce/checkouts/single-column-checkout/App"),
  "e-commerce/checkouts/two-columns-checkout": () => import("../blocks/e-commerce/checkouts/two-columns-checkout/App"),

  // E-Commerce / Filters
  "e-commerce/filters/booking-filters": () => import("../blocks/e-commerce/filters/booking-filters/App"),
  "e-commerce/filters/color-filter": () => import("../blocks/e-commerce/filters/color-filter/App"),
  "e-commerce/filters/ecommerce-filters": () => import("../blocks/e-commerce/filters/ecommerce-filters/App"),
  "e-commerce/filters/ecommerce-filters-with-popover": () => import("../blocks/e-commerce/filters/ecommerce-filters-with-popover/App"),
  "e-commerce/filters/ecommerce-filters-with-sidebar": () => import("../blocks/e-commerce/filters/ecommerce-filters-with-sidebar/App"),
  "e-commerce/filters/pricing-filter": () => import("../blocks/e-commerce/filters/pricing-filter/App"),
  "e-commerce/filters/pricing-filter-faded": () => import("../blocks/e-commerce/filters/pricing-filter-faded/App"),
  "e-commerce/filters/rating-filter": () => import("../blocks/e-commerce/filters/rating-filter/App"),
  "e-commerce/filters/tag-group-filter": () => import("../blocks/e-commerce/filters/tag-group-filter/App"),

  // E-Commerce / Product List
  "e-commerce/product-list/basic-product-list": () => import("../blocks/e-commerce/product-list/basic-product-list/App"),
  "e-commerce/product-list/place-list-grid": () => import("../blocks/e-commerce/product-list/place-list-grid/App"),
  "e-commerce/product-list/place-list-grid-loading-state": () => import("../blocks/e-commerce/product-list/place-list-grid-loading-state/App"),
  "e-commerce/product-list/product-list-grid": () => import("../blocks/e-commerce/product-list/product-list-grid/App"),
  "e-commerce/product-list/product-list-with-available-colors": () => import("../blocks/e-commerce/product-list/product-list-with-available-colors/App"),
  "e-commerce/product-list/product-list-with-popular-items": () => import("../blocks/e-commerce/product-list/product-list-with-popular-items/App"),
  "e-commerce/product-list/product-list-with-popular-items-and-cta": () => import("../blocks/e-commerce/product-list/product-list-with-popular-items-and-cta/App"),
  "e-commerce/product-list/product-list-with-ratings": () => import("../blocks/e-commerce/product-list/product-list-with-ratings/App"),
  "e-commerce/product-list/product-list-without-wrapper": () => import("../blocks/e-commerce/product-list/product-list-without-wrapper/App"),

  // E-Commerce / Product View
  "e-commerce/product-view/product-view-info": () => import("../blocks/e-commerce/product-view/product-view-info/App"),

  // E-Commerce / Reviews
  "e-commerce/reviews/review-comment-card": () => import("../blocks/e-commerce/reviews/review-comment-card/App"),
  "e-commerce/reviews/reviews-with-modal-review": () => import("../blocks/e-commerce/reviews/reviews-with-modal-review/App"),
  "e-commerce/reviews/reviews-with-search-and-sort": () => import("../blocks/e-commerce/reviews/reviews-with-search-and-sort/App"),
  "e-commerce/reviews/reviews-with-summary-rating-card": () => import("../blocks/e-commerce/reviews/reviews-with-summary-rating-card/App"),
  "e-commerce/reviews/summary-rating-card": () => import("../blocks/e-commerce/reviews/summary-rating-card/App"),
  "e-commerce/reviews/two-columns-reviews": () => import("../blocks/e-commerce/reviews/two-columns-reviews/App"),

  // Marketing / Banners
  "marketing/banners/basic-banner": () => import("../blocks/marketing/banners/basic-banner/App"),
  "marketing/banners/between-justified-banner": () => import("../blocks/marketing/banners/between-justified-banner/App"),
  "marketing/banners/brand-colors-banner": () => import("../blocks/marketing/banners/brand-colors-banner/App"),
  "marketing/banners/floating-at-bottom-and-centered-banner": () => import("../blocks/marketing/banners/floating-at-bottom-and-centered-banner/App"),
  "marketing/banners/floating-at-bottom-banner": () => import("../blocks/marketing/banners/floating-at-bottom-banner/App"),
  "marketing/banners/floating-banner": () => import("../blocks/marketing/banners/floating-banner/App"),
  "marketing/banners/gradient-banner": () => import("../blocks/marketing/banners/gradient-banner/App"),
  "marketing/banners/inverted-banner": () => import("../blocks/marketing/banners/inverted-banner/App"),

  // Marketing / Cookie Consents
  "marketing/cookie-consents/basic-cookie-consent": () => import("../blocks/marketing/cookie-consents/basic-cookie-consent/App"),
  "marketing/cookie-consents/cookie-consent-at-bottom-center": () => import("../blocks/marketing/cookie-consents/cookie-consent-at-bottom-center/App"),
  "marketing/cookie-consents/cookie-consent-at-bottom-right-animated": () => import("../blocks/marketing/cookie-consents/cookie-consent-at-bottom-right-animated/App"),
  "marketing/cookie-consents/cookie-consent-at-bottom-right-with-vertical-buttons": () => import("../blocks/marketing/cookie-consents/cookie-consent-at-bottom-right-with-vertical-buttons/App"),
  "marketing/cookie-consents/cookie-consent-with-full-width": () => import("../blocks/marketing/cookie-consents/cookie-consent-with-full-width/App"),
  "marketing/cookie-consents/fixed-at-bottom-minimal-cookie-consent": () => import("../blocks/marketing/cookie-consents/fixed-at-bottom-minimal-cookie-consent/App"),
  "marketing/cookie-consents/floating-at-bottom-minimal-cookie-consent": () => import("../blocks/marketing/cookie-consents/floating-at-bottom-minimal-cookie-consent/App"),
  "marketing/cookie-consents/minimal-cookie-consent-with-brand-colors": () => import("../blocks/marketing/cookie-consents/minimal-cookie-consent-with-brand-colors/App"),

  // Marketing / FAQs
  "marketing/faqs/basic-faqs": () => import("../blocks/marketing/faqs/basic-faqs/App"),
  "marketing/faqs/centered-faqs": () => import("../blocks/marketing/faqs/centered-faqs/App"),
  "marketing/faqs/faqs-with-divider": () => import("../blocks/marketing/faqs/faqs-with-divider/App"),
  "marketing/faqs/two-columns-faqs": () => import("../blocks/marketing/faqs/two-columns-faqs/App"),

  // Marketing / Footers
  "marketing/footers/basic-footer-with-theme-switch": () => import("../blocks/marketing/footers/basic-footer-with-theme-switch/App"),
  "marketing/footers/centered-footer-with-social-links": () => import("../blocks/marketing/footers/centered-footer-with-social-links/App"),
  "marketing/footers/footer-with-columns": () => import("../blocks/marketing/footers/footer-with-columns/App"),
  "marketing/footers/footer-with-columns-and-newsletter": () => import("../blocks/marketing/footers/footer-with-columns-and-newsletter/App"),

  // Marketing / Hero Sections
  "marketing/hero-sections/hero-section-basic": () => import("../blocks/marketing/hero-sections/hero-section-basic/App"),
  "marketing/hero-sections/hero-section-with-bottom-app-screenshot": () => import("../blocks/marketing/hero-sections/hero-section-with-bottom-app-screenshot/App"),
  "marketing/hero-sections/hero-section-with-bottom-app-skewed-screenshot": () => import("../blocks/marketing/hero-sections/hero-section-with-bottom-app-skewed-screenshot/App"),
  "marketing/hero-sections/hero-section-with-centered-navbar-and-bottom-app-screenshot": () => import("../blocks/marketing/hero-sections/hero-section-with-centered-navbar-and-bottom-app-screenshot/App"),

  // Marketing / Pricing
  "marketing/pricing/basic-pricing": () => import("../blocks/marketing/pricing/basic-pricing/App"),
  "marketing/pricing/pricing-with-blurred-background": () => import("../blocks/marketing/pricing/pricing-with-blurred-background/App"),
  "marketing/pricing/pricing-with-featured-tier": () => import("../blocks/marketing/pricing/pricing-with-featured-tier/App"),
  "marketing/pricing/pricing-with-featured-tier-filled": () => import("../blocks/marketing/pricing/pricing-with-featured-tier-filled/App"),
  "marketing/pricing/pricing-with-most-popular-tier": () => import("../blocks/marketing/pricing/pricing-with-most-popular-tier/App"),
  "marketing/pricing/pricing-with-most-popular-tier-filled": () => import("../blocks/marketing/pricing/pricing-with-most-popular-tier-filled/App"),
  "marketing/pricing/pricing-with-most-popular-tier-highlighted": () => import("../blocks/marketing/pricing/pricing-with-most-popular-tier-highlighted/App"),
  "marketing/pricing/simple-pricing-selector": () => import("../blocks/marketing/pricing/simple-pricing-selector/App"),

  // Marketing / Pricing Comparison
  "marketing/pricing-comparison/basic-pricing-comparison": () => import("../blocks/marketing/pricing-comparison/basic-pricing-comparison/App"),
  "marketing/pricing-comparison/pricing-comparison-with-blurred-background": () => import("../blocks/marketing/pricing-comparison/pricing-comparison-with-blurred-background/App"),
  "marketing/pricing-comparison/pricing-comparison-with-featured-tier": () => import("../blocks/marketing/pricing-comparison/pricing-comparison-with-featured-tier/App"),
  "marketing/pricing-comparison/pricing-comparison-with-featured-tier-filled": () => import("../blocks/marketing/pricing-comparison/pricing-comparison-with-featured-tier-filled/App"),
  "marketing/pricing-comparison/pricing-comparison-with-highlighted-tier": () => import("../blocks/marketing/pricing-comparison/pricing-comparison-with-highlighted-tier/App"),
  "marketing/pricing-comparison/pricing-comparison-with-most-popular-tier": () => import("../blocks/marketing/pricing-comparison/pricing-comparison-with-most-popular-tier/App"),
  "marketing/pricing-comparison/pricing-comparison-with-most-popular-tier-soft": () => import("../blocks/marketing/pricing-comparison/pricing-comparison-with-most-popular-tier-soft/App"),
  "marketing/pricing-comparison/pricing-comparison-with-sticky-header": () => import("../blocks/marketing/pricing-comparison/pricing-comparison-with-sticky-header/App"),

  // Marketing / Teams
  "marketing/teams/basic-team-page": () => import("../blocks/marketing/teams/basic-team-page/App"),
};
