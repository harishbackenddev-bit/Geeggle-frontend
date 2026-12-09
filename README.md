# Geeggle Frontend (React + TypeScript + Vite + Tailwind)

Same structure as RU-MAX: `components / layouts / pages / context / services / constants / types / lib`, alias `@/` → `src/`.

```
cp .env.example .env   # VITE_API_URL=http://localhost:8000
npm install
npm run dev
```

## Reusable components
- `components/ui`: Button, Input/Select/Textarea/PasswordInput/Field, Card, Avatar, Badge, StatusBadge, Rating, SkillTags, PricePill, EmptyState, SectionTitle, Toggle, Checkbox, ProgressBar, Tabs/PillTabs, Pagination, Modal, Popover/ActionMenu/StatusDropdown, Donut/Legend, Stepper/StatusTracker, Accordion, TagInput, FileDropzone, RichTextEditor, Logo
- `components/common`: PageBanner, StatCard, Panel, UpgradeCard, CompletenessCard, QuickActionList, CTABanner, TrustStrip, StepsRow, FilterSection
- `components/cards`: JobCard, JobRow, TalentCard, ApplicationRow, SaveButton, MessageButton, IconStat
- `components/forms/SearchBar`, `components/Header/Navbar`, `components/Footer/Footer`, `components/ProtectedRoute`
- Layouts: WebsiteLayout, AuthLayout, DashboardLayout (sidebar driven by `constants/navigation.ts`)
