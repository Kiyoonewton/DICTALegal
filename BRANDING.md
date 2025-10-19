# DICTALegal Branding Guidelines

## Overview

The aesthetic of the platform is to appear professional yet modern, elevated and simplistic to use.

## Typography

### Fonts

- **Manrope** - Used for all headings (H1, H2, H3, H4, H5, H6)
- **Source Sans 3** - Used for body text, paragraphs, and UI elements

### Implementation

**Tailwind CSS v4 Configuration (in `app/globals.css`):**

```css
@import "tailwindcss";

@theme {
  --color-navy: #0b132b;
  --color-red: #8b0000;
  --color-brown: #3d251e;
  --color-white: #fafafa;

  --font-family-manrope: var(--font-manrope);
  --font-family-source-sans: var(--font-source-sans);
}

/* Headings */
h1,
h2,
h3,
h4,
h5,
h6 {
  font-family: var(--font-family-manrope);
}

/* Body */
body {
  font-family: var(--font-family-source-sans);
}
```

## Color Palette

### Primary Colors

| Color Name | Hex Code  | Usage                                                   |
| ---------- | --------- | ------------------------------------------------------- |
| Navy       | `#0B132B` | Primary brand color, buttons, sidebar, main UI elements |
| Red        | `#8B0000` | Delete actions, warnings, errors                        |
| Brown      | `#3D251E` | Primary text color                                      |
| White      | `#FAFAFA` | Background color, card backgrounds                      |

### Color Usage Guidelines

#### Navy (#0B132B)

- Sidebar background
- Primary buttons
- Progress bars
- Active navigation items
- Logo container background (when inverted)

#### Red (#8B0000)

- Delete buttons
- Stop/cancel actions
- Error messages
- Subscription cancellation

#### Brown (#3D251E)

- Body text
- Headings
- Form labels
- General content

#### White (#FAFAFA)

- Page backgrounds
- Card backgrounds
- Text on dark backgrounds
- Input field backgrounds

## Logo

**Status**: Logo will be provided
**Specs Required**:

- SVG format preferred
- Transparent background
- Multiple sizes (16x16, 32x32, 64x64, 128x128)
- Color and white versions

**Current Implementation**:

- Placeholder "DL" logo in white on navy background
- 48x48px square with rounded corners

## UI Guidelines

### Layout Structure

1. **Fixed Sidebar Navigation**

   - Width: 256px (w-64)
   - Background: Navy (#0B132B)
   - Position: Left side, full height
   - Contains: Logo, navigation menu, logout button

2. **Header**

   - Background: White
   - Contains: Brand name (DICTALegal) and user welcome message
   - Shadow: Subtle drop shadow for depth

3. **Main Content Area**

   - Background: Off-white (#FAFAFA)
   - Max width: Centered with appropriate margins
   - Padding: Consistent spacing (2rem/32px)

4. **Footer**
   - Background: White
   - Border: Top border
   - Content: "By using DICTALegal you are agreeing to our Terms and Privacy Policy."
   - Text size: Small (0.875rem)
   - Color: Brown (#3D251E)

### Component Styling

#### Buttons

**Primary Button**

- Background: Navy (#0B132B)
- Text: White
- Hover: Lighter navy (#1a2447)
- Padding: 12px 32px
- Border radius: 8px
- Font: Source Sans 3, semi-bold

**Delete Button**

- Background: Red (#8B0000) with 10% opacity
- Text: Red (#8B0000)
- Hover: Slightly darker
- Padding: 8px 16px
- Border radius: 8px

**Secondary/Ghost Button**

- Background: Off-white (#FAFAFA)
- Text: Brown (#3D251E)
- Hover: Slight darkening
- Padding: 8px 16px
- Border radius: 8px

#### Cards

- Background: White
- Border radius: 12px (rounded-xl)
- Shadow: Medium shadow (shadow-md)
- Padding: 24px (p-6)

#### Form Inputs

- Border: Navy with 20% opacity (#0B132B33)
- Border radius: 8px
- Padding: 12px 16px
- Focus: Ring in navy color
- Text: Brown (#3D251E)
- Font: Source Sans 3

#### Navigation Items

- Text: White with 80% opacity (inactive)
- Background: Transparent
- Hover: White with 5% opacity background
- Active: White text with 10% opacity background
- Border radius: 8px
- Padding: 8px 16px

### Design Principles

1. **Minimalism**

   - Clean, uncluttered interfaces
   - Adequate white space
   - Focus on content and functionality

2. **Professionalism**

   - Consistent spacing and alignment
   - Professional typography hierarchy
   - Subtle animations and transitions

3. **Modern Aesthetic**

   - Rounded corners (8px-12px)
   - Soft shadows
   - Contemporary color palette
   - Modern iconography

4. **Simplicity**
   - Clear visual hierarchy
   - Intuitive navigation
   - Self-explanatory UI elements
   - Minimal clicks to complete tasks

### Accessibility

- Text contrast ratios meet WCAG AA standards
- Focus indicators on interactive elements
- Keyboard navigation support
- Descriptive labels for form inputs

### Responsive Behavior

- Sidebar collapses to hamburger menu on mobile
- Cards stack vertically on smaller screens
- Maintain readability across all devices
- Touch-friendly button sizes on mobile

## Brand Voice

When writing copy for the platform:

- **Professional**: Use clear, precise language
- **Concise**: Keep messages brief and to the point
- **Helpful**: Provide clear instructions and guidance
- **Trustworthy**: Emphasize security and reliability

## File Naming Conventions

- Use kebab-case for file names: `user-profile.tsx`
- Component files: PascalCase: `Layout.tsx`
- Keep names descriptive and specific
- Avoid abbreviations unless commonly understood

## Implementation Notes

All pages and components in the DICTALegal application follow these branding guidelines consistently. The color palette, typography, and UI patterns create a cohesive, professional experience throughout the platform.
