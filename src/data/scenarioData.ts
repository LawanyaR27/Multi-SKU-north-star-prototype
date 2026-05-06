// Scenario data configurations for Problem X-Ray Panel
// Three independent scenario axes that combine to produce prototype data

export type CustomerType = 'new' | 'existing';
export type EnterpriseSize = 'big' | 'small';
export type TrackingLimit = 'normal' | 'nearing' | 'over';

export interface ScenarioState {
  customerType: CustomerType;
  enterpriseSize: EnterpriseSize;
  trackingLimit: TrackingLimit;
}

export const DEFAULT_SCENARIO: ScenarioState = {
  customerType: 'existing',
  enterpriseSize: 'big',
  trackingLimit: 'normal',
};

// ── License data shaped by scenario ──────────────────────────────────

export interface ScenarioLicenseStats {
  Enterprise: { assigned: number; total: number; available: number };
  'AI Readiness': { assigned: number; total: number; available: number };
  'AI Growth': { assigned: number; total: number; available: number };
}

export interface ScenarioAddOnInventoryItem {
  type: string;
  purchased: number;
  activated: number;
  forLicense: 'Enterprise' | 'AI Growth' | 'AI Readiness';
}

export interface ScenarioDataSet {
  licenseStats: ScenarioLicenseStats;
  addOnInventory: ScenarioAddOnInventoryItem[];
  totalUsers: number;
  totalGroups: number;
  poolCount: number;
}

// Compute scenario data from the three axes
export function getScenarioData(scenario: ScenarioState): ScenarioDataSet {
  const { customerType, enterpriseSize, trackingLimit } = scenario;

  // ── Base license totals from enterprise size ──
  // Big: Enterprise=1000, AI Readiness=1000, AI Growth=1000
  // Small: Enterprise=10, AI Readiness=20, AI Growth=20
  const baseTotalEnterprise = enterpriseSize === 'big' ? 1000 : 10;
  const baseTotalAIReadiness = enterpriseSize === 'big' ? 1000 : 20;
  const baseTotalAIGrowth = enterpriseSize === 'big' ? 1000 : 20;

  // ── Utilization ratios ──
  // New customer: 5-10% range → use 0.07 baseline
  // Existing customer: ~60% range → use 0.60 baseline
  // Tracking limit affects ADD-ONS ONLY — base licenses cannot exceed their total
  // Base licenses cap at 100% utilization (assigned ≤ total)
  let baseLicenseRatio: number;
  if (trackingLimit === 'over') {
    baseLicenseRatio = customerType === 'new' ? 0.95 : 1.0;
  } else if (trackingLimit === 'nearing') {
    baseLicenseRatio = customerType === 'new' ? 0.85 : 0.88;
  } else {
    // normal
    baseLicenseRatio = customerType === 'new' ? 0.07 : 0.60;
  }

  // Base license assigned — ALWAYS capped at total (no overusage possible)
  const entAssigned = Math.min(Math.round(baseTotalEnterprise * baseLicenseRatio), baseTotalEnterprise);
  const airAssigned = Math.min(Math.round(baseTotalAIReadiness * baseLicenseRatio), baseTotalAIReadiness);
  const aigAssigned = Math.min(Math.round(baseTotalAIGrowth * baseLicenseRatio), baseTotalAIGrowth);

  // ── Add-on purchased seats ──
  // Big: Enterprise add-ons=500 each, AI Readiness add-ons=500, AI Growth add-ons=500
  // Small: Enterprise add-ons=5 each, AI Readiness add-ons=20, AI Growth add-ons=20
  const entAddonPurchased = enterpriseSize === 'big' ? 500 : 5;
  const airAddonPurchased = enterpriseSize === 'big' ? 500 : 20;
  const aigAddonPurchased = enterpriseSize === 'big' ? 500 : 20;

  // Add-on activation ratio follows tracking limit
  let effectiveAddonRatio: number;
  if (trackingLimit === 'over') {
    effectiveAddonRatio = customerType === 'new' ? 1.0 : 1.04;
  } else if (trackingLimit === 'nearing') {
    effectiveAddonRatio = customerType === 'new' ? 0.82 : 0.90;
  } else {
    effectiveAddonRatio = customerType === 'new' ? 0.08 : 0.60;
  }

  // Enterprise add-ons: Labs, Grow with Google, AI Roleplay Enhanced
  // AI Readiness add-ons: AI Connectors
  // AI Growth add-ons: AI Roleplay Premium
  const addOnInventory: ScenarioAddOnInventoryItem[] = [
    { type: 'Labs', purchased: entAddonPurchased, activated: Math.round(entAddonPurchased * Math.min(effectiveAddonRatio * 1.05, trackingLimit === 'over' ? 1.1 : 1.0)), forLicense: 'Enterprise' },
    { type: 'Grow with Google', purchased: entAddonPurchased, activated: Math.round(entAddonPurchased * effectiveAddonRatio * 0.8), forLicense: 'Enterprise' },
    { type: 'AI Roleplay Enhanced', purchased: entAddonPurchased, activated: Math.round(entAddonPurchased * effectiveAddonRatio * 0.9), forLicense: 'Enterprise' },
    { type: 'AI Connectors', purchased: airAddonPurchased, activated: Math.round(airAddonPurchased * Math.min(effectiveAddonRatio * 1.02, trackingLimit === 'over' ? 1.08 : 1.0)), forLicense: 'AI Readiness' },
    { type: 'AI Roleplay Premium', purchased: aigAddonPurchased, activated: Math.round(aigAddonPurchased * Math.min(effectiveAddonRatio * 1.1, trackingLimit === 'over' ? 1.12 : 1.0)), forLicense: 'AI Growth' },
  ];

  return {
    licenseStats: {
      Enterprise: { assigned: entAssigned, total: baseTotalEnterprise, available: baseTotalEnterprise - entAssigned },
      'AI Readiness': { assigned: airAssigned, total: baseTotalAIReadiness, available: baseTotalAIReadiness - airAssigned },
      'AI Growth': { assigned: aigAssigned, total: baseTotalAIGrowth, available: baseTotalAIGrowth - aigAssigned },
    },
    addOnInventory,
    totalUsers: enterpriseSize === 'big' ? (customerType === 'new' ? 8500 : 12400) : (customerType === 'new' ? 42 : 50),
    totalGroups: enterpriseSize === 'big' ? (customerType === 'new' ? 12 : 60) : (customerType === 'new' ? 3 : 6),
    poolCount: enterpriseSize === 'big' ? (customerType === 'new' ? 1 : 4) : 1,
  };
}

// ── Problem statements ──────────────────────────────────────────────

export const OVERALL_PROBLEM_STATEMENT =
  'We are transitioning from a single-license + add-on model to a multi-license architecture where add-ons are provisioned at the org level. Any employee with a base license can access any add-on content — but doing so consumes a seat. This prototype explores how that shift affects key admin portal touchpoints.';

export type PageKey = 'overview' | 'licenses' | 'license-pools' | 'roles-permissions';

export const PAGE_OVERALL_PROBLEM_STATEMENTS: Partial<Record<PageKey, string>> = {
  'roles-permissions':
    'We are transitioning from a single-license + add-on model to a multi-license architecture where add-ons are provisioned at the org level. With multiple base license types coexisting, admin roles need granular permission control — but the current system has no dedicated interface for managing who can do what across license management, content curation, and reporting.',
};

export const PAGE_PROBLEM_STATEMENTS: Record<PageKey, string> = {
  overview:
    'How does the admin quickly assess overall license health — total seat utilization and add-on consumption — when multiple base licenses coexist, each with different add-on eligibility and usage patterns?',
  licenses:
    'How does the admin manage and monitor individual license types and their associated add-ons, understand per-license utilization, and take action when seats are nearing or exceeding limits?',
  'license-pools':
    'How does the admin distribute and manage licenses across organizational units (pools) — allocating seats, monitoring per-pool utilization, and rebalancing capacity when departments grow or contract?',
  'roles-permissions':
    'How does the admin assign, modify, and audit user roles and their granular permissions — across user management, license management, content curation, insights, and account settings — when different roles need different access levels and some permissions are conditional on whether the user holds a license?',
};

// ── Design rationale per page + scenario ─────────────────────────────

export interface RationaleEntry {
  title: string;
  description: string;
}

export function getDesignRationale(page: PageKey, scenario: ScenarioState): RationaleEntry[] {
  const { customerType, enterpriseSize, trackingLimit } = scenario;
  const rationale: RationaleEntry[] = [];

  // Page-level rationale
  if (page === 'overview') {
    rationale.push({
      title: 'License summary card',
      description: 'Surfaces aggregate seat counts and a utilization progress bar so the admin can assess health at a glance without drilling into each license.',
    });

    if (trackingLimit === 'over') {
      rationale.push({
        title: 'At-limit warning banner',
        description: 'A destructive-styled alert appears when any add-on hits or exceeds its purchased seat limit, with a direct \"Contact support\" CTA. Base licenses are capped at 100% — overusage is only possible for add-ons.',
      });
    } else if (trackingLimit === 'nearing') {
      rationale.push({
        title: 'Warning indicators',
        description: 'Amber status chips and progress bars signal 80%+ add-on utilization, nudging the admin to act before limits are reached.',
      });
    }

    if (customerType === 'new') {
      rationale.push({
        title: 'Onboarding context',
        description: 'For new customers, lower utilization numbers are expected. The UI avoids false alarms by keeping status indicators green when usage is naturally low.',
      });
    }
  }

  if (page === 'licenses') {
    rationale.push({
      title: 'Per-license add-on grid',
      description: 'Each license card expands to show a 2-column add-on grid with color-coded backgrounds matching the three-tier status system (green/amber/red).',
    });

    if (enterpriseSize === 'big') {
      rationale.push({
        title: 'Scale indicators',
        description: 'Large enterprises see seat counts in the thousands. The UI uses formatted numbers and percentage-based progress bars to maintain readability at scale.',
      });
    } else {
      rationale.push({
        title: 'Small team simplicity',
        description: 'With fewer seats, absolute numbers are more meaningful than percentages. The card layout remains the same but the data feels more personal and actionable.',
      });
    }

    if (trackingLimit === 'over') {
      rationale.push({
        title: 'Add-on overage highlighting',
        description: 'Add-ons exceeding purchased seats display a red background with a warning banner explaining overage billing implications. Base license rows never show overusage — only add-on seat tracking surfaces red alerts.',
      });
    }

    rationale.push({
      title: 'Add-on mapping per license',
      description: 'Enterprise has Labs, Grow with Google, and AI Roleplay Enhanced. AI Readiness has AI Connectors. AI Growth has AI Roleplay Premium. Each card shows its specific add-ons.',
    });
  }

  if (page === 'license-pools') {
    rationale.push({
      title: 'Pool-based license distribution',
      description: 'License pools let admins segment seat allocations by department or team, enabling decentralized management while maintaining org-level visibility.',
    });

    if (enterpriseSize === 'big') {
      rationale.push({
        title: 'Multi-pool complexity',
        description: 'Large enterprises typically need multiple pools to delegate license management across business units. The UI shows per-pool utilization bars and allows reallocation between pools.',
      });
    } else {
      rationale.push({
        title: 'Single pool simplicity',
        description: 'Small teams often operate with just the default pool. The UI still surfaces pool management to introduce the concept, but keeps the experience lightweight.',
      });
    }

    if (trackingLimit === 'nearing' || trackingLimit === 'over') {
      rationale.push({
        title: 'Pool-level warnings',
        description: 'When a pool\'s allocated seats are nearing or at capacity, amber/red indicators appear on the pool card, helping admins decide whether to reallocate from other pools or purchase more.',
      });
    }

    if (customerType === 'new') {
      rationale.push({
        title: 'Pool onboarding',
        description: 'New customers start with a single default pool. The "Create pool" CTA is prominent to encourage organizational structuring early in the adoption journey.',
      });
    }
  }

  if (page === 'roles-permissions') {
    rationale.push({
      title: 'Table-first audit view',
      description: 'The table-first approach gives admins an immediate audit view — who has what role, what license, how many permissions — without drilling into individual profiles.',
    });
    rationale.push({
      title: 'Inline editing with safeguards',
      description: 'Inline role and license dropdowns reduce friction for common changes while confirmation modals prevent accidental edits.',
    });
    rationale.push({
      title: 'Capability-based permission grouping',
      description: 'The permission modal groups features by functional domain (not by role) so admins think in terms of capabilities, not abstractions.',
    });
    rationale.push({
      title: 'License-gated content management',
      description: 'Disabling content management for unlicensed users enforces the business rule at the UI level rather than relying on backend validation alone.',
    });

    if (enterpriseSize === 'big') {
      rationale.push({
        title: 'Scalable role assignment',
        description: 'Large enterprises have many admins across departments. The role table supports search, role/license filtering, and inline badge dropdowns to manage assignments efficiently at scale.',
      });
    } else {
      rationale.push({
        title: 'Lean admin setup',
        description: 'Small teams have fewer role-holders. The table keeps the experience lightweight while still exposing the full permissions editor for fine-grained control.',
      });
    }

    if (trackingLimit === 'over') {
      rationale.push({
        title: 'License pressure on role-holders',
        description: 'When add-on seats are at limit, assigning a license to a role-holder who needs content access means consuming a scarce seat. The confirmation modal surfaces this trade-off.',
      });
    } else if (trackingLimit === 'nearing') {
      rationale.push({
        title: 'Seat awareness in role management',
        description: 'With add-on seats nearing limits, admins should be mindful when assigning licenses to role-holders. The UI doesn\'t block assignment but the broader context panel highlights capacity pressure.',
      });
    }

    if (customerType === 'new') {
      rationale.push({
        title: 'Default role bootstrapping',
        description: 'New customers start with a small set of role-holders. The "Add role" CTA and streamlined search help onboard the initial admin team quickly.',
      });
    }
  }

  return rationale;
}

// ── Scenario change explanations ─────────────────────────────────────

export function getScenarioChangeExplanation(page: PageKey, scenario: ScenarioState): string {
  const { customerType, enterpriseSize, trackingLimit } = scenario;

  // Roles & Permissions has a static "What Changed" explanation (no scenario switching)
  if (page === 'roles-permissions') {
    return 'Replaced the flat role assignment model with a user-centric RBAC table. Admins can now see all role holders at a glance, change roles and license types inline with confirmation safeguards, and edit granular View/Edit permissions per module through a Zoom-style sidebar modal. Content management permissions are automatically disabled for unlicensed users. A two-step "Add role" flow lets admins search for a user, assign a role, and configure permissions in one sequence.';
  }

  const parts: string[] = [];

  // Customer type context
  if (customerType === 'new') {
    parts.push('Showing a new customer with low adoption (5–10% utilization) — usage numbers are naturally low, and fewer groups/pools exist.');
  } else {
    parts.push('Showing a mature customer with ~60% utilization and a fully configured admin environment.');
  }

  // Enterprise size context
  if (enterpriseSize === 'big') {
    parts.push(`Scaled to a large enterprise (10,000+ users) with 1,000 seats per license type, multiple license pools, and complex group structures.`);
  } else {
    parts.push(`Scaled to a small team (50 users) with 10–20 seats per license type, where absolute seat numbers are small and the admin setup is straightforward.`);
  }

  // Tracking limit context
  if (trackingLimit === 'normal') {
    parts.push('All add-on seats are safely under 80% utilization — no warnings or alerts are displayed. Base licenses are within their purchased limits.');
  } else if (trackingLimit === 'nearing') {
    parts.push('Several add-ons are between 80–99% utilization — amber warning indicators and nudge banners appear. Base licenses are near capacity but cannot be exceeded.');
  } else {
    parts.push('One or more add-ons have exceeded their purchased seat limit — red alerts, overage warnings, and \"Contact support\" CTAs are shown. Base licenses are at capacity (overusage is not possible for base licenses).');
  }

  return parts.join(' ');
}