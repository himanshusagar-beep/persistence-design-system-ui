# Figma Design-page coverage

This inventory maps the audited Figma **Design** page to canonical design-system assets. Duplicated or scaled source frames map to one reusable implementation.

| Figma element or cluster | Design-system implementation | Status |
|---|---|---|
| `Frame 1566663611–3613` helper screens | `VoiceCallPanel` ready, active and complete states | Covered |
| `Sign IN` | `SignInPanel` | Covered |
| `Slide 16:9 - 29` create account | `SignInPanel mode="signup"` | Covered |
| `S1 · Details` | `ProfileSetupPanel` | Covered |
| Duplicate `S2 · What best descibes you` frames | `ProfileSetupPanel` and `RoleSetupPanel`, with corrected naming | Covered |
| `S3 · Where did you hear about us?` | `AttributionPanel` and `SourceChip` | Covered |
| Business / Clients / Personal cards | `ChoiceCard` | Covered |
| Monthly call-volume selection | `Select` within `RoleSetupPanel` | Covered |
| `build`, `deploy`, `monitor`, `system` cards | `NavigationGroupCard` | Covered |
| Duplicate `Side Nav` frames | Canonical `SideNav` | Covered |
| Dashboard `Home screen` frames | Responsive product shell, `MetricCard` and chart pattern | Covered |
| Product-collage `Home screen` | Product-pattern documentation section | Represented |
| `Frame 127` customer logo wall | `TrustStrip` | Covered |
| Compliance badge row | `ComplianceStrip` | Covered |
| Investor logo row | `InvestorStrip` | Covered |
| `Frame 1566663586` agent selector | `AgentSelector` | Covered |
| `insurance's selected` | `IndustryTile industry="Insurance"` | Covered and renamed |
| `selected healthcare` | `IndustryTile industry="Healthcare"` | Covered |
| Avatar and industry examples | `AgentSelector` options | Covered |
| `White bg, Color logo` | `LogoTreatment treatment="color"` | Covered |
| `Purple bg, white logo` | `LogoTreatment treatment="inverse"` | Covered |
| `Black & white` | `LogoTreatment treatment="mono"` | Covered |
| Duplicate `Logo Dark` and `Company logo` | Canonical `Logo` and `Logomark` | Covered |
| `Logomark-loader-spin` and `Logomark-animated` | Static `Logomark`, tokenized motion guidance and reduced-motion support | Covered foundation |
| `LinkedIn cover - 3`, `-4`, `-6` | `LinkedInCover`, normalized to a 4:1 safe composition | Covered |
| `LinkedIn cover - 5` nonstandard ratio | Normalized into `LinkedInCover`; source ratio deprecated | Resolved |
| Empty `Frame 1566663608` | No component | Intentionally excluded |
| `Frame 1566663598` video-verification icon | Voice-helper status/icon slot | Represented |
| `Slide 16:9 - 17`, `-18`, `-28` and campaign/pitch compositions | Presentation templates, not product components | Documented only |

## Coverage rule

Product controls and repeated visual patterns become components. Customer logos, compliance marks and campaign claims remain content supplied by approved brand/legal sources. One-off pitch slides remain templates so they do not pollute the product API.
