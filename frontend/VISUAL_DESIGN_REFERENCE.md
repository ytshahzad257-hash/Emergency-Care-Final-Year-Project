# 🎨 Visual Design Reference & Component Library

## Design Tokens

### Color System

```
┌─────────────────────────────────────────────────────┐
│             PRIMARY COLORS (Sky Blue)               │
├─────────────────────────────────────────────────────┤
│ primary-50   #f0f9ff  (Lightest)                    │
│ primary-100  #e0f2fe                                │
│ primary-200  #bae6fd                                │
│ primary-300  #7dd3fc                                │
│ primary-400  #38bdf8                                │
│ primary-500  #0ea5e9  (Light)                       │
│ primary-600  #0284c7  ★ DEFAULT ★                  │
│ primary-700  #0369a1                                │
│ primary-800  #075985                                │
│ primary-900  #0c3d66                                │
│ primary-950  #082f49  (Darkest)                     │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│           SECONDARY COLORS (Purple)                 │
├─────────────────────────────────────────────────────┤
│ secondary-50   #f5f3ff  (Lightest)                  │
│ secondary-100  #ede9fe                              │
│ secondary-200  #ddd6fe                              │
│ secondary-300  #c4b5fd                              │
│ secondary-400  #a78bfa                              │
│ secondary-500  #8b5cf6  (Light)                     │
│ secondary-600  #7c3aed  ★ DEFAULT ★                │
│ secondary-700  #6d28d9                              │
│ secondary-800  #5b21b6                              │
│ secondary-900  #4c1d95  (Darkest)                   │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│              STATUS COLORS                          │
├─────────────────────────────────────────────────────┤
│ success  #10b981  ✓ (Green)                         │
│ warning  #f59e0b  ⚠ (Amber)                         │
│ danger   #ef4444  ✗ (Red)                           │
│ info     #0ea5e9  ℹ (Cyan)                          │
├─────────────────────────────────────────────────────┤
│ white    #ffffff                                    │
│ dark-50  #f9fafb  (Lightest Gray)                   │
│ dark-100 #f3f4f6                                    │
│ dark-200 #e5e7eb                                    │
│ dark-300 #d1d5db                                    │
│ dark-400 #9ca3af                                    │
│ dark-500 #6b7280                                    │
│ dark-600 #4b5563                                    │
│ dark-700 #374151                                    │
│ dark-800 #1f2937                                    │
│ dark-900 #111827  ★ Text Color ★                   │
│ dark-950 #030712  (Darkest)                         │
└─────────────────────────────────────────────────────┘
```

---

## Typography System

```
┌──────────────────────────────────────────────┐
│        FONT FAMILIES                         │
├──────────────────────────────────────────────┤
│ Headings: Poppins (600-900 weight)          │
│ Body:     Inter (400-600 weight)            │
└──────────────────────────────────────────────┘

┌──────────────────────────────────────────────┐
│        FONT SIZES                            │
├──────────────────────────────────────────────┤
│ xs     12px / 16px   (Small labels)          │
│ sm     14px / 20px   (Captions)              │
│ base   16px / 24px   (Body text)             │
│ lg     18px / 28px   (Large text)            │
│ xl     20px / 28px   (Call-to-action)        │
│ 2xl    24px / 32px   (Section titles)        │
│ 3xl    30px / 36px   (Page titles)           │
│ 4xl    36px / 1.1    (Large headlines)       │
│ 5xl    48px / 1.1    (Hero headlines)        │
│ 6xl    60px / 1.1    (Extra large)           │
└──────────────────────────────────────────────┘

┌──────────────────────────────────────────────┐
│        FONT WEIGHTS                          │
├──────────────────────────────────────────────┤
│ Light:      300 (Subtle text)                │
│ Normal:     400 (Body copy)                  │
│ Medium:     500 (Emphasis)                   │
│ Semibold:   600 (Buttons, labels)            │
│ Bold:       700 (Headings)                   │
│ Extrabold:  800 (Strong emphasis)            │
│ Black:      900 (Hero text)                  │
└──────────────────────────────────────────────┘
```

---

## Spacing Scale

```
┌────────────────────────────────────────────────────┐
│            SPACING VALUES                          │
├────────────────────────────────────────────────────┤
│ 0:   0px    │ 1:  4px    │ 2:  8px    │ 3: 12px   │
│ 4:  16px    │ 5: 20px    │ 6: 24px    │ 7: 28px   │
│ 8:  32px    │ 9: 36px    │ 10: 40px   │ 12: 48px  │
│ 14: 56px    │ 16: 64px   │ 18: 72px   │ 20: 80px  │
│ 24: 96px    │ 28: 112px  │ 32: 128px  │ 36: 144px │
└────────────────────────────────────────────────────┘

Use for: Margins, Padding, Gaps, etc.
Example: p-4 (16px), m-6 (24px), gap-8 (32px)
```

---

## Border Radius

```
┌────────────────────────────────────────────┐
│          BORDER RADIUS VALUES              │
├────────────────────────────────────────────┤
│ none   0px     (Square)                    │
│ xs     4px     (Subtle rounding)           │
│ sm     8px     (Small buttons)             │
│ md    12px     (Default cards) ★           │
│ lg    16px     (Large elements)            │
│ xl    20px     (Large cards)               │
│ 2xl   24px     (Modal dialogs)             │
│ 3xl   32px     (Extra rounded)             │
│ full  9999px   (Pills, circles)            │
└────────────────────────────────────────────┘
```

---

## Shadow System

```
┌──────────────────────────────────────────────────────┐
│              SHADOW LEVELS                           │
├──────────────────────────────────────────────────────┤
│ xs  0 1px 2px rgba(0,0,0,0.05)      (Subtle)       │
│ sm  0 1px 3px rgba(0,0,0,0.1)       (Small)        │
│ md  0 4px 6px rgba(0,0,0,0.1)   ★ Default ★        │
│ lg  0 10px 15px rgba(0,0,0,0.1)    (Large)        │
│ xl  0 20px 25px rgba(0,0,0,0.1)    (Extra)        │
│ 2xl 0 25px 50px rgba(0,0,0,0.25)   (Maximum)      │
│ inner inset 0 2px 4px rgba(0,0,0,0.06) (Inner)    │
│ none none                            (No shadow)   │
└──────────────────────────────────────────────────────┘
```

---

## Component Anatomy

### Button Component

```
┌─────────────────────────────────────┐
│        PRIMARY BUTTON               │
├─────────────────────────────────────┤
│  Padding:    px-6 py-3 (16px 12px) │
│  Font:       semibold, medium size  │
│  Color:      bg-primary-600         │
│  Text:       text-white             │
│  Radius:     rounded-lg (16px)      │
│  Hover:      bg-primary-700, shadow │
│  Active:     scale-95               │
│  Disabled:   opacity-50             │
└─────────────────────────────────────┘

VARIANTS:
┌──────────┬──────────┬────────────┬──────────┐
│ Primary  │Secondary │ Outline    │ Ghost    │
│ bg-blue  │bg-purple │border-blue │text-blue │
│ w-full   │w-auto    │w-auto      │w-auto    │
└──────────┴──────────┴────────────┴──────────┘

SIZES:
┌─────┬─────┬─────┬────┬──────┐
│ sm  │ md  │ lg  │ xl │block │
│12px │16px │18px │18px│100%  │
└─────┴─────┴─────┴────┴──────┘
```

### Card Component

```
┌────────────────────────────────────┐
│         CARD STRUCTURE             │
├────────────────────────────────────┤
│ Padding:      p-6 (24px)          │
│ Background:   bg-white            │
│ Border:       rounded-lg (16px)   │
│ Shadow:       shadow-md            │
│ Hover:        shadow-lg, lifted   │
│ Transition:   200-300ms           │
├────────────────────────────────────┤
│         CARD VARIANTS              │
├────────────────────────────────────┤
│ default  - White with shadow      │
│ elevated - Enhanced shadow        │
│ bordered - Border instead shadow   │
│ gradient - Gradient background    │
└────────────────────────────────────┘
```

### Input Component

```
┌────────────────────────────────────┐
│      INPUT FIELD STRUCTURE         │
├────────────────────────────────────┤
│ Padding:      px-4 py-3           │
│ Border:       border-2 dark-200   │
│ Radius:       rounded-lg (16px)   │
│ Focus:        ring-2 primary-500  │
│ Font:         base size           │
│ Placeholder:  text-dark-400       │
│ Disabled:     opacity-50          │
├────────────────────────────────────┤
│ ERROR STATE                        │
│ Border:       border-danger       │
│ Ring:         ring-danger         │
│ Message:      text-danger, text-sm│
└────────────────────────────────────┘
```

---

## Animation Timings

```
┌──────────────────────────────┐
│   ANIMATION DURATIONS        │
├──────────────────────────────┤
│ Quick:     150-200ms         │
│ Normal:    300-400ms         │
│ Slow:      500-700ms         │
│ Slowest:   800-1000ms        │
└──────────────────────────────┘

┌──────────────────────────────┐
│   EASING FUNCTIONS           │
├──────────────────────────────┤
│ In:        accelerate        │
│ Out:       decelerate        │
│ In-out:    cubic-bezier      │
│ Linear:    constant speed    │
└──────────────────────────────┘

┌──────────────────────────────┐
│   ANIMATION TYPES            │
├──────────────────────────────┤
│ fadeIn:       200-300ms      │
│ slideUp:      300-400ms      │
│ slideDown:    300-400ms      │
│ slideLeft:    300-400ms      │
│ slideRight:   300-400ms      │
│ scaleIn:     200-300ms      │
│ pulse:       2000ms          │
│ bounce:      1000ms          │
│ blob:        7000ms          │
│ float:       3000ms          │
└──────────────────────────────┘
```

---

## Responsive Grid System

```
┌───────────────────────────────────────────────┐
│       RESPONSIVE BREAKPOINTS                  │
├───────────────────────────────────────────────┤
│ Mobile:       < 640px   (No prefix)           │
│ Tablet (sm):  640px+    (sm:)                 │
│ Laptop (md):  768px+    (md:)                 │
│ Desktop (lg): 1024px+   (lg:)                 │
│ Large (xl):   1280px+   (xl:)                 │
│ X-Large (2xl):1536px+   (2xl:)                │
└───────────────────────────────────────────────┘

USAGE EXAMPLES:
┌─────────────────────────────────────────┐
│ text-sm md:text-base lg:text-lg         │
│ (Small on mobile, larger on desktop)    │
│                                         │
│ grid-cols-1 md:grid-cols-2 lg:grid...  │
│ (1 column mobile, 2 tablet, 3 desktop) │
│                                         │
│ hidden md:block                         │
│ (Hidden on mobile, visible on tablet+) │
│                                         │
│ flex-col md:flex-row                    │
│ (Stack vertical mobile, horizontal up)  │
└─────────────────────────────────────────┘
```

---

## Layout Patterns

### Hero Section

```
┌─────────────────────────────────────────┐
│    HERO SECTION TEMPLATE                │
├─────────────────────────────────────────┤
│  min-h-screen (Full viewport height)    │
│  bg-gradient-to-br (Gradient)           │
│  relative (Position context)            │
│  overflow-hidden (Clip children)        │
│  py-20 md:py-32 lg:py-40                │
│                                         │
│  └─ Content Container                   │
│     max-w-7xl mx-auto px-4              │
│     grid grid-cols-1 lg:grid-cols-2     │
│     gap-8 lg:gap-16                     │
│     items-center                        │
└─────────────────────────────────────────┘
```

### Card Grid

```
┌──────────────────────────────────────┐
│    CARD GRID TEMPLATE                │
├──────────────────────────────────────┤
│  grid                                │
│  grid-cols-1 (Mobile: 1 column)      │
│  md:grid-cols-2 (Tablet: 2)          │
│  lg:grid-cols-3 (Desktop: 3)         │
│  gap-8 (32px spacing)                │
│                                      │
│  └─ Card (repeated)                  │
│     variant="default"                │
│     className="group"                │
│     hover lift effect                │
└──────────────────────────────────────┘
```

### Navigation

```
┌──────────────────────────────────────┐
│    NAVBAR TEMPLATE                   │
├──────────────────────────────────────┤
│  fixed w-full z-50                   │
│  bg-white shadow-lg                  │
│  transition on scroll                │
│                                      │
│  └─ Flex Container                   │
│     h-16 md:h-20                     │
│     items-center justify-between      │
│     px-4 sm:px-6 lg:px-8             │
│                                      │
│     ├─ Logo (flex items-center)      │
│     ├─ Nav Links (hidden md:flex)    │
│     └─ Buttons (hidden md:flex)      │
│                                      │
│  └─ Mobile Menu                      │
│     md:hidden                        │
│     appears below navbar              │
│     slide-down animation              │
└──────────────────────────────────────┘
```

---

## Color Usage Guidelines

### Text Colors

```
Primary Text:      text-dark-900  (#111827)
Secondary Text:    text-dark-600  (#4b5563)
Tertiary Text:     text-dark-500  (#6b7280)
Disabled Text:     text-dark-400  (#9ca3af)
Light Text:        text-dark-300  (#d1d5db)
White Text:        text-white     (#ffffff)

Actionable:        text-primary-600
Success:           text-success
Warning:           text-warning
Error:             text-danger
```

### Background Colors

```
Page Background:   bg-dark-50     (#f9fafb)
Card Background:   bg-white
Section Pattern:   bg-gradient-to-br
Active Element:    bg-primary-600
Hover Element:     bg-primary-50
Disabled:          bg-dark-100
Transparent Gray:  bg-dark-50 opacity-50
Overlay:           bg-black opacity-50
```

### Border Colors

```
Default Border:    border-dark-200
Subtle Border:     border-dark-100
Accent Border:     border-primary-600
Success Border:    border-success
Error Border:      border-danger
Focus Border:      border-primary-600
```

---

## Interactive States

```
┌─────────────────────────────────────┐
│         BUTTON STATES               │
├─────────────────────────────────────┤
│ Default:  Full opacity, shadow      │
│ Hover:    Darker bg, shadow-lg      │
│ Focus:    ring-2 primary-500        │
│ Active:   scale-95 (pressed)        │
│ Disabled: opacity-50, cursor-not    │
│ Loading:  opacity-75, spinner       │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│       INPUT FIELD STATES            │
├─────────────────────────────────────┤
│ Default:  border-dark-200           │
│ Hover:    border-dark-300           │
│ Focus:    ring-2 primary-500        │
│ Error:    border-danger, ring-danger│
│ Disabled: opacity-50, bg-dark-100   │
│ Filled:   bg-white, border          │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│       CARD STATES                   │
├─────────────────────────────────────┤
│ Default:  shadow-md                 │
│ Hover:    shadow-lg, -translate-y-2 │
│ Active:   shadow-xl, scale-105      │
│ Loading:  opacity-75                │
│ Disabled: opacity-50                │
└─────────────────────────────────────┘
```

---

## Accessibility

```
┌──────────────────────────────────────┐
│     ACCESSIBILITY FEATURES           │
├──────────────────────────────────────┤
│ ✓ Focus States     (ring-2)          │
│ ✓ Color Contrast   (WCAG AA)         │
│ ✓ Touch Targets    (44px minimum)    │
│ ✓ Alt Text         (Images)          │
│ ✓ Semantic HTML    (Proper tags)     │
│ ✓ ARIA Labels      (Form inputs)     │
│ ✓ Keyboard Nav     (Tab, Enter)      │
│ ✓ Screen Readers   (Tested)          │
└──────────────────────────────────────┘
```

---

## Quick Reference

### Class Naming Pattern

```
Property   Breakpoint   Modifier
  ↓           ↓           ↓
 text-     [sm:]       primary-600

Examples:
text-lg              - 18px on mobile
md:text-xl           - 20px on tablet+
lg:text-2xl          - 24px on desktop+

bg-primary-600       - Blue background
hover:bg-primary-700 - Darker on hover
focus:ring-primary   - Focus outline
disabled:opacity-50  - Disabled state
```

---

## Component Quick Code

### Button
```jsx
<Button variant="primary" size="lg">
  Click Me
</Button>
```

### Input
```jsx
<Input label="Name" {...register('name')} />
```

### Card
```jsx
<Card variant="default">
  <h3>Title</h3>
  <p>Content</p>
</Card>
```

### Badge
```jsx
<Badge variant="success">Active</Badge>
```

### Alert
```jsx
<Alert type="success" message="Success!" />
```

### Modal
```jsx
<Modal isOpen={true} onClose={() => {}}>
  Modal content
</Modal>
```

---

## Summary

This visual reference provides:
- ✅ Complete color system
- ✅ Typography guidelines
- ✅ Spacing scale
- ✅ Component anatomy
- ✅ Animation timing
- ✅ Responsive patterns
- ✅ Layout templates
- ✅ Accessibility standards
- ✅ Quick code snippets

Use this as your go-to reference for all design decisions!

---

**Last Updated: February 2026**
**Status: Production Ready** ✅
