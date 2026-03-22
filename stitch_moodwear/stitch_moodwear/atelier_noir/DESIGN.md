# Design System Strategy: The Digital Editorial

## 1. Overview & Creative North Star
The Creative North Star for this system is **"The Algorithmic Atelier."** 

This design system is a synthesis of high-fashion heritage and future-facing intelligence. It moves away from the "app-like" rigidity of standard UI grids, instead adopting the composition of a luxury fashion magazine. We are building a space where high-tech precision meets the soulful intentionality of *Vogue*. 

To break the "template" look, we utilize:
*   **Intentional Asymmetry:** Heavy use of whitespace and "negative" margins to draw focus.
*   **Overlapping Elements:** Allowing typography or interactive chips to bleed over image containers to create depth.
*   **Brutalist Sharpness:** Utilizing $0px$ corner radius exclusively to mimic the sharp, cut edges of high-end photography and architectural fashion.

## 2. Colors
Our palette balances a deep, obsidian foundation with "Electric Jewels"—vibrant primary and secondary accents that feel neon-charged yet sophisticated.

*   **Primary (`#ffb2be`) & Secondary (`#bdf4ff`):** These are our "Digital Silks." Use these for interactive moments.
*   **Background (`#131313`):** This is our "Void." It isn't just dark; it is the stage for our content.

### The "No-Line" Rule
Standard 1px borders are strictly prohibited for sectioning. They feel "cheap" and structural. Instead, define boundaries through:
*   **Color Shifts:** Use `surface-container-low` (`#1c1b1b`) sitting against `surface` (`#131313`) to define regions.
*   **Tonal Transitions:** Vertical white space from the spacing scale (e.g., `16` or `20`) is your primary divider.

### Surface Hierarchy & Nesting
Treat the UI as physical layers of premium material. 
*   **Surface Container Lowest (`#0e0e0e`):** Use for deeply inset areas or "wells" of content.
*   **Surface Container Highest (`#353534`):** Use for elements that need to pull toward the user's eye, such as active states or high-importance navigation elements.

### The "Glass & Gradient" Rule
To add "soul," use **Glassmorphism**. Floating elements should use a semi-transparent `surface-variant` with a 20px backdrop-blur. 
*   **Signature Textures:** For high-impact CTAs, use a linear gradient from `primary` (`#ffb2be`) to `primary-container` (`#dc0c5a`). This creates a luminous, 3D effect that feels like polished metal or back-lit fabric.

## 3. Typography
The typography is a dialogue between the classic (Noto Serif) and the clinical (Manrope).

*   **Display & Headlines (Noto Serif):** These are our "Editorial Voice." Use `display-lg` (3.5rem) with tighter letter-spacing for high-fashion impact. They convey authority and luxury.
*   **Body & Labels (Manrope):** This is our "AI Voice." It provides clean, readable, and functional data. 
*   **Hierarchy Note:** Always pair a `headline-lg` with a `body-md` in high contrast. The leap in scale is what creates the "premium" feel. Never settle for mid-tier sizes that look cluttered.

## 4. Elevation & Depth
In this system, depth is felt, not seen. We avoid heavy dropshadows in favor of **Tonal Layering**.

*   **The Layering Principle:** Stack `surface-container-low` on `surface`. The shift in hex code creates a soft, natural lift that mimics the way light hits different fabrics.
*   **Ambient Shadows:** If an element must float (e.g., a modal or top-level menu), use a shadow with a blur of 40px and 6% opacity. Use a tinted shadow color derived from `on-surface` (`#e5e2e1`) to ensure it feels like a natural shadow on a dark surface.
*   **The "Ghost Border" Fallback:** If a container requires definition for accessibility, use the `outline-variant` token at 15% opacity. It should be barely perceptible—a whisper of a line.

## 5. Components

### Buttons
*   **Primary:** Sharp 0px corners. Background: `primary-container` (`#dc0c5a`). Text: `on-primary-container`.
*   **Secondary:** Ghost-style. No fill. Border: `outline` at 20% opacity. 
*   **Interactions:** On hover, primary buttons should transition to a `primary` (`#ffb2be`) glow.

### Input Fields
*   **Styling:** No bounding boxes. Use a single bottom border (`outline-variant`) or a subtle `surface-container-high` background.
*   **Typography:** Labels must use `label-sm` (Manrope) in all-caps with 0.05rem letter spacing.

### Cards & Lists
*   **The Rule of Separation:** Forbid divider lines. Use `surface-container-low` for card backgrounds and `2.5` (0.85rem) spacing between list items. 
*   **Visual Interest:** In list views, utilize an "Alternating Grid." The first item might be 100% width, while the next two are 50% width, mimicking a magazine layout.

### Chips
*   **Action Chips:** Small, high-contrast pills. Background: `secondary-container` (`#00e3fd`).
*   **Typography:** Use `label-md`.

### Additional Component: The "Editorial Lookbook" Carousel
*   A horizontal scroll component where images overlap slightly, and the `headline-sm` text is positioned absolutely over the image using `surface-variant` glassmorphism.

## 6. Do's and Don'ts

### Do
*   **Do** embrace extreme vertical spacing. If a section feels too close to another, double the spacing token.
*   **Do** use `primary-fixed` and `secondary-fixed` for static data visualizations to give them a "glowing" AI aesthetic.
*   **Do** align all text to a strict left-margin to maintain the editorial "spine."

### Don't
*   **Don't** use any rounded corners. Even 2px is too much. Sharpness is luxury.
*   **Don't** use "pure" black (#000000). Use our `surface` (`#131313`) to ensure the vibrancy of the "Electric Jewels" doesn't feel harsh.
*   **Don't** use standard icons. Use ultra-thin (1pt) stroke icons to match the sophistication of the Noto Serif headline weights.