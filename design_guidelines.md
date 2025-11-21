# Design Guidelines: AI Content Creation & Instagram Management Platform

## Design Approach
**Design System:** Modern productivity-focused system inspired by Linear, Notion, and Grammarly  
**Rationale:** Utility-driven application requiring efficiency, clarity, and professional polish for content creators

## Typography System
- **Primary Font:** Inter (Google Fonts) - clean, modern, highly legible
- **Secondary Font:** JetBrains Mono (for code/prompts if needed)
- **Hierarchy:**
  - H1: text-4xl md:text-5xl font-bold (page titles)
  - H2: text-2xl md:text-3xl font-semibold (section headers)
  - H3: text-xl font-semibold (card titles)
  - Body: text-base (16px) - main content
  - Small: text-sm (14px) - metadata, timestamps
  - Caption: text-xs (12px) - helper text

## Layout System
**Spacing Units:** Tailwind units of 2, 4, 6, 8, 12, 16 (e.g., p-4, m-8, gap-6)
- Consistent padding: p-4 on mobile, p-8 on desktop
- Section spacing: space-y-8 between major sections
- Component gaps: gap-4 within cards, gap-6 between cards

**Container Strategy:**
- Max-width: max-w-7xl for all pages
- Centered: mx-auto px-4 md:px-8

## Page-Specific Layouts

### 1. Home Page (Idea Generation)
**Layout:** Single-column centered focus design
- Hero section: min-h-[70vh] with centered prompt interface
- Gradient background or subtle pattern (not specified)
- Prompt box: max-w-3xl mx-auto, prominent size
- Input area: Large textarea (min-h-[200px]) with rounded-2xl border
- Generated results: Cards below in single column, max-w-4xl
- Sidebar history panel (optional): Fixed right side, w-80, showing recent generations

**Components:**
- Large prompt input with floating label "Generate your ideas..."
- Generate button: Full-width md:w-auto, prominent size (h-12)
- Result cards: Generous padding (p-6), rounded-xl, shadow-sm
- Action buttons on results: Copy, Save, Refine

### 2. Post Management Page
**Layout:** Dashboard-style multi-column
- Top bar: Flex row with "Create Post" button (primary), filter/sort controls
- Main grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Each post card: Aspect ratio container for Instagram preview

**Post Card Components:**
- Image preview: aspect-ratio-square, rounded-t-xl
- Content section: p-4, containing caption preview (line-clamp-3)
- Meta row: Flex justify-between with scheduled time + status badge
- Action buttons: Flex gap-2 - Edit (icon), Schedule (icon), Delete (icon), Post Now (primary)
- Status badges: rounded-full px-3 py-1 text-xs (Draft, Scheduled, Posted)

**Create/Edit Modal:**
- Full-screen overlay on mobile, max-w-4xl centered modal on desktop
- Split layout: Left side - image upload/preview (w-1/2), Right side - form fields
- Form includes: Image upload, Caption textarea (h-32), Hashtag input, Schedule datetime picker
- Footer: Cancel + Save Draft + Schedule buttons

**Scheduling Interface:**
- Calendar view option: Monthly grid with scheduled posts marked
- List view: Time-sorted with date headers
- Date/time picker: Native or custom with clear visibility

### 3. Grammar Correction Page
**Layout:** Split-screen editor style
- Two-column on desktop: grid-cols-1 lg:grid-cols-2 gap-8
- Left: Input editor, Right: Corrected output
- Mobile: Stacked with clear "Before/After" labels

**Editor Components:**
- Textarea: min-h-[400px], rounded-xl, monospace font option toggle
- Character/word count: Bottom right, text-sm
- Check Grammar button: Centered between panels, rounded-full, shadow-md
- Error highlights: Inline underlines with popover explanations
- Suggestion cards: p-4, rounded-lg, with accept/reject buttons
- Export options: Download, Copy buttons at bottom

### 4. About Page
**Layout:** Long-form content design
- Hero: py-20 with centered heading + tagline (max-w-3xl)
- Feature grid: grid-cols-1 md:grid-cols-3 gap-8
- How it works: Numbered steps in vertical flow on mobile, horizontal on desktop
- FAQ section: Accordion-style components

**Components:**
- Feature cards: p-8, rounded-2xl, text-center with icon top
- Step indicators: Large numbers (text-5xl), with connecting lines between
- FAQ items: Collapsible with + icon, border-b dividers

## Global Navigation
**Header:** Sticky top-0, h-16, backdrop-blur, border-b
- Logo/Brand: Left aligned
- Nav links: Center on desktop (Home, Posts, Grammar Check, About)
- User actions: Right aligned (Profile icon or Sign In)
- Mobile: Hamburger menu, slide-in drawer

**Footer:** py-12, border-t
- Three columns on desktop: About, Links, Contact
- Social icons row
- Copyright notice

## Component Library

**Buttons:**
- Primary: h-10 px-6 rounded-lg font-medium
- Secondary: h-10 px-6 rounded-lg border-2
- Icon only: h-10 w-10 rounded-lg flex items-center justify-center
- Sizes: sm (h-8), md (h-10), lg (h-12)

**Input Fields:**
- Standard: h-12 px-4 rounded-lg border
- Textarea: min-h-[120px] p-4 rounded-lg border
- Focus states: Ring outline, border emphasis
- Labels: text-sm font-medium mb-2

**Cards:**
- Default: rounded-xl border shadow-sm p-6
- Interactive: Hover elevation increase (shadow-md)
- Compact: p-4 for smaller content

**Modals/Dialogs:**
- Overlay: fixed inset-0 backdrop-blur-sm
- Content: max-w-2xl mx-auto mt-20 rounded-2xl shadow-2xl
- Header: px-6 py-4 border-b
- Body: p-6
- Footer: px-6 py-4 border-t flex justify-end gap-3

**Icons:**
- Library: Heroicons via CDN
- Sizes: w-5 h-5 (default), w-6 h-6 (larger contexts)
- Usage: Inline with text, button prefixes, status indicators

## Responsive Breakpoints
- Mobile: Base styles, single column
- Tablet: md: (768px) - Two columns where appropriate
- Desktop: lg: (1024px) - Full multi-column layouts
- Wide: xl: (1280px) - Maximum container widths

## Accessibility
- All interactive elements: min-h-[44px] for touch targets
- Form labels: Always visible, properly associated
- Focus indicators: Clear ring outlines on all focusable elements
- Semantic HTML: Proper heading hierarchy, nav, main, article tags
- ARIA labels: On icon-only buttons and complex interactions

## Key Interactions
- No page transitions or complex animations
- Subtle hover states: Slight elevation or border emphasis
- Loading states: Skeleton screens for content, spinners for actions
- Success/error feedback: Toast notifications (top-right, dismissible)
- Form validation: Inline errors below fields

This design prioritizes clarity, efficiency, and professional polish suitable for content creators managing social media and AI-generated content.