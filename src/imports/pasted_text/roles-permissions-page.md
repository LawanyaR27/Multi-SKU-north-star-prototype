# Figma Make Prompt: Roles & Permissions Page

Copy the prompt below into Figma Make to generate the Roles & Permissions settings page.

---

## Prompt

Create a **Roles & Permissions** settings page under the Settings section of the admin tools sidebar. This is a user-centric RBAC management page. Design the following screens/states:

---

### Screen 1: Main Table View

**Page header:**
- Title: "Roles & Permissions"
- Subtitle: "Manage who can do what across your organization. Assign system roles to control access to admin tools, content, licenses, and reporting."
- Primary CTA button (top right): "+ Add role" (filled purple/brand button)

**Summary stats row** (3 cards in a horizontal row):
- Card 1: "15" / "Users with roles"
- Card 2: "5" / "Roles in use"
- Card 3: "3" / "License-free users"
- Each card has a light border, rounded corners, and the number is bold/large with the label smaller below it.

**Search and filters row:**
- Search input with search icon: "Search by name or email..."
- Filter button 1: "Filter by role" with shield icon and chevron
- Filter button 2: "Filter by license" with ticket icon and chevron

**Users table** with these columns:
- **NAME**: Avatar circle (initials, brand purple background) + Name (bold) + Email (muted, smaller) stacked vertically
- **ROLE**: Clickable role badge (pill shape with chevron arrow) — color-coded per role:
  - Organization Admin → purple/brand fill, white text
  - License Manager → green tint (#DCFCE7 bg, #166534 text)
  - Group Leader → blue tint (#DBEAFE bg, #1E40AF text)
  - Curator → purple tint (#F3E8FF bg, #6B21A8 text)
  - Reporter → sky blue tint (#E0F2FE bg, #075985 text)
- **LICENSE TYPE**: Clickable dropdown badge showing license type (Enterprise, AI Readiness, AI Growth) in brand purple tint, or dashed border "No license" for unlicensed users
- **PERMISSIONS**: Clickable number showing count of enabled permissions (styled as brand-colored link text)
- **STATUS**: Green dot + "Active" or gray dot + "Inactive"
- **ACTIONS**: Three-dot (more) icon button — no pencil/edit icon

Use the existing users already created in the prototype to populate the table rows.

---

### Screen 2: Role Dropdown (overlay state)

When clicking a role badge, show a dropdown with these options:
- Organization Admin
- License Manager
- Group Leader
- Curator
- Reporter

Each option has a small color dot matching its badge color. The current role shows a checkmark. Selecting a different role triggers a confirmation modal.

---

### Screen 3: Actions Dropdown (overlay state)

When clicking the three-dot icon on a row, show a dropdown with 2 options:
- "Edit permissions" (with document icon)
- "Remove from role" (in red/destructive color, with X icon)

---

### Screen 4: Edit Permissions Modal (Licensed User)

A centered modal overlay (900px wide, max 85vh height) with:

**Header:**
- Title: "Edit Permissions"
- Subtitle: "{User Name} · {Role Name}" (e.g., "Sarah Chen · Organization Admin")
- Close (X) button top right

**Body — split layout:**

**Left sidebar** (240px, light background):
A vertical list of 5 module sections, each showing:
- Icon + Module label + Permission count badge (small purple circle with number)
- Active module has brand-colored left border + brand text color + surface background
- Modules:
  1. 👥 User management (5)
  2. 🎫 License management (3)
  3. 📖 Content management (5)
  4. 📊 Insights & Reporting (5)
  5. ⚙️ Account & Settings (4)

**Right content area** — shows the selected module's permissions as a list:

**Column headers:** FEATURE | VIEW | EDIT

Each permission row has:
- Label (bold) + description (muted, smaller) on the left
- View checkbox (purple when checked) in the center
- Edit checkbox (purple when checked) on the right

**Module: User management**
- Add users / "Add or invite new users to the organization or specific groups" / — / ✅
- Remove users / "Remove users from the organization" / — / ✅
- Deactivate users / "Deactivate user accounts to revoke access without deletion" / — / ✅
- Manage groups / "Create, edit, delete groups and manage group membership" / ✅ / ✅
- Manage pools / "View or manage license pool configuration and user assignment to pools" / ✅ / ✅

**Module: License management**
- Assign license / "Assign, revoke, and change license types for users" / — / ✅
- Manage license pool / "Create, edit, and configure license pool allocation and budgets" / ✅ / ✅
- Approve license request / "View and approve or reject license requests submitted by users" / ✅ / ✅

**Module: Content management**
- All courses / "View or manage the full course catalog" / ✅ / ✅
- Custom courses / "Create, edit, and publish custom courses" / ✅ / ✅
- Imported courses / "Import and manage external courses" / ✅ / ✅
- Learning paths / "Create and manage learning paths" / ✅ / ✅
- Assessments / "Create and manage assessments" / ✅ / ✅

**Module: Insights & Reporting**
- Skill insights / "View skill gap analysis and skill adoption data" / ✅ / — (view only)
- User adoption / "View user adoption metrics and funnel analysis" / ✅ / — (view only)
- User activity / "View individual user activity and engagement data" / ✅ / — (view only)
- Course insights / "View course performance and completion rates" / ✅ / — (view only)
- Data exports / "Generate and download data export reports" / ✅ / ✅

**Module: Account & Settings**
- Billing / "View or manage billing, invoices, and payment settings" / ✅ / ✅
- SSO & SCIM / "Configure single sign-on and user provisioning" / ✅ / ✅
- Customize appearance / "Customize branding, colors, and portal appearance" / ✅ / ✅
- APIs & Integrations / "Manage API keys and third-party integrations" / ✅ / ✅

**Footer:**
- Left: "{N} permissions enabled" (muted text)
- Right: "Cancel" (outlined) + "Save changes" (brand filled)

---

### Screen 5: Edit Permissions Modal (Unlicensed User — Disabled Content Management)

Same modal as Screen 4, but for a user without a license (e.g., "Mark Thompson · Organization Admin · No license"):

- The "Content management" sidebar item appears **grayed out/disabled** (40% opacity) with a **lock icon** instead of a count badge
- Clicking Content management does nothing (or shows a warning state)
- If shown, the content area displays a **yellow warning banner** with lock icon:
  - Title: "License required"
  - Description: "This user does not have a license. Content management permissions are only available to users with an active license. Assign a license to enable these permissions."
- Permission count shows 17 instead of 22 (content permissions excluded)

---

### Screen 6: Add Role Modal

A centered modal (480px wide):

**Header:** "Add role" with close (X) button

**Body:**
- **Search user** field: Input with search icon, placeholder "Search by name or email..."
  - Typing shows a dropdown of matching users with avatar + name + email
- **Assign role** dropdown: "Select a role..." with chevron, opens to show all 5 roles

**Footer:**
- "Cancel" (outlined) + "Add & configure permissions" (brand filled, disabled until both user and role selected)

After clicking "Add & configure permissions", the Edit Permissions modal opens automatically for the new user.

---

### Screen 7: Confirmation Modal — Change Role

A small centered modal (440px):
- Yellow/amber warning icon (circle with triangle exclamation)
- Title: "Change role?"
- Description: "Changing {Name}'s role from {Current Role} to {New Role} will reset their permissions to the default {New Role} permissions. Any custom permission changes will be lost."
- Buttons: "Cancel" (outlined) + "Change role" (amber/warning filled)

---

### Screen 8: Confirmation Modal — Remove License

Same layout as Screen 7:
- Title: "Remove license?"
- Description: "Removing the license from {Name} will revoke their access to content management features. Their content permissions will be disabled. This action can be reversed by assigning a new license."
- Buttons: "Cancel" + "Remove license" (amber)

---

### Screen 9: Confirmation Modal — Assign License

Same layout:
- Title: "Assign license?"
- Description: "Assigning a {License Type} license to {Name} will enable content management permissions and consume a license seat. Do you want to proceed?"
- Buttons: "Cancel" + "Assign license" (amber)

---

### Screen 10: Confirmation Modal — Remove from Role

Same layout but red/destructive variant:
- Red warning icon
- Title: "Remove from role?"
- Description: "This will remove {Name} from the {Role} role and revoke all associated permissions. This action cannot be undone."
- Buttons: "Cancel" + "Remove from role" (red/destructive filled)

---

### Design Notes

- This page lives under **Settings** in the left sidebar, as the first item
- Use the existing design system tokens for colors, typography, and spacing
- All role badges are interactive (clickable dropdowns) — not static labels
- License type badges are also interactive dropdowns
- The permissions count in the table is clickable and opens the Edit Permissions modal
- The three-dot menu only has 2 options: "Edit permissions" and "Remove from role" — there is no separate pencil/edit icon
- Table rows have a subtle hover state (surface background color)
- Empty state for the table when filters return no results: centered icon + "No users found matching your filters."