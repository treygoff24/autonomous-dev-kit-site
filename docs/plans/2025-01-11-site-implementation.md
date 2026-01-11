# Autonomous Dev Kit Site Implementation Plan

> **For Claude:** Spawn `plan-executor` agent to implement this plan task-by-task.

**Goal:** Build a static landing page + documentation site for the Autonomous Dev Kit with vanilla HTML/CSS/JS, dark terminal aesthetic, <50KB total weight.

**Architecture:** Single-page scrolling for landing/paths, multi-page docs section. Web Components for reusable UI. CSS Custom Properties for theming. Progressive enhancement (works without JS). No build step required.

**Tech Stack:** Vanilla HTML5, CSS3 (Custom Properties, Grid, Flexbox), ES Modules, Web Components, zero dependencies.

---

## Phase 1: Foundation (Core Structure + Design System)

### Task 1.1: Project Scaffold

**Parallel:** no
**Blocked by:** none
**Owned files:** `index.html`, `css/reset.css`, `css/variables.css`, `css/base.css`, `js/main.js`

**Files:**
- Create: `index.html`
- Create: `css/reset.css`
- Create: `css/variables.css`
- Create: `css/base.css`
- Create: `js/main.js`

**Step 1: Create directory structure**

```bash
mkdir -p css js components
```

**Step 2: Create HTML shell with semantic structure**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Autonomous Dev Kit - What AI coding tools promised. What this one delivers.">
  <title>Autonomous Dev Kit</title>
  <link rel="stylesheet" href="css/reset.css">
  <link rel="stylesheet" href="css/variables.css">
  <link rel="stylesheet" href="css/base.css">
  <script type="module" src="js/main.js" defer></script>
</head>
<body>
  <a href="#main" class="skip-link">Skip to main content</a>
  <header class="site-header">
    <nav class="nav" aria-label="Main navigation">
      <a href="/" class="nav__logo">Autonomous Dev Kit</a>
      <a href="https://github.com/thetreygoff/autonomous-dev-kit" class="nav__github" target="_blank" rel="noopener">GitHub</a>
    </nav>
  </header>
  <main id="main">
    <!-- Content sections will be added -->
  </main>
  <footer class="site-footer">
    <p>Built with the Autonomous Dev Kit</p>
    <a href="https://github.com/thetreygoff/autonomous-dev-kit" target="_blank" rel="noopener">GitHub</a>
  </footer>
</body>
</html>
```

**Step 3: Create CSS reset**

```css
/* css/reset.css */
*, *::before, *::after {
  box-sizing: border-box;
}

* {
  margin: 0;
  padding: 0;
}

html {
  font-size: 16px;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

body {
  min-height: 100vh;
  line-height: 1.6;
}

img, picture, video, canvas, svg {
  display: block;
  max-width: 100%;
}

input, button, textarea, select {
  font: inherit;
}

p, h1, h2, h3, h4, h5, h6 {
  overflow-wrap: break-word;
}

a {
  color: inherit;
  text-decoration: none;
}

ul, ol {
  list-style: none;
}
```

**Step 4: Create CSS variables (design tokens)**

```css
/* css/variables.css */
:root {
  /* Colors - Dark Terminal Palette */
  --bg-primary: #0a0a0a;
  --bg-secondary: #111111;
  --bg-tertiary: #1a1a1a;
  --text-primary: #e0e0e0;
  --text-secondary: #888888;
  --accent-primary: #00ff88;
  --accent-secondary: #0088ff;
  --accent-warning: #ff8800;
  --border-color: #333333;
  --glow-color: rgba(0, 255, 136, 0.3);

  /* Typography */
  --font-mono: 'JetBrains Mono', 'IBM Plex Mono', 'Fira Code', monospace;
  --font-size-xs: 0.75rem;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
  --font-size-xl: 1.25rem;
  --font-size-2xl: 1.5rem;
  --font-size-3xl: 2rem;
  --font-size-4xl: 2.5rem;
  --font-size-5xl: 3rem;

  /* Spacing */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-24: 6rem;

  /* Layout */
  --max-width: 1200px;
  --content-width: 800px;

  /* Borders */
  --border-radius-sm: 4px;
  --border-radius-md: 8px;
  --border-radius-lg: 12px;

  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-base: 250ms ease;
  --transition-slow: 350ms ease;
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --transition-fast: 0ms;
    --transition-base: 0ms;
    --transition-slow: 0ms;
  }
}
```

**Step 5: Create base styles**

```css
/* css/base.css */
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap');

body {
  font-family: var(--font-mono);
  font-size: var(--font-size-base);
  color: var(--text-primary);
  background-color: var(--bg-primary);
}

/* Skip link for accessibility */
.skip-link {
  position: absolute;
  top: -100%;
  left: 50%;
  transform: translateX(-50%);
  background: var(--accent-primary);
  color: var(--bg-primary);
  padding: var(--space-2) var(--space-4);
  z-index: 1000;
  border-radius: var(--border-radius-sm);
}

.skip-link:focus {
  top: var(--space-2);
}

/* Focus states */
:focus-visible {
  outline: 2px solid var(--accent-primary);
  outline-offset: 2px;
}

/* Links */
a {
  transition: color var(--transition-fast);
}

a:hover {
  color: var(--accent-primary);
}

/* Code */
code, pre {
  font-family: var(--font-mono);
  background: var(--bg-tertiary);
  border-radius: var(--border-radius-sm);
}

code {
  padding: var(--space-1) var(--space-2);
  font-size: var(--font-size-sm);
}

pre {
  padding: var(--space-4);
  overflow-x: auto;
}

pre code {
  padding: 0;
  background: none;
}

/* Utility classes */
.container {
  width: 100%;
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 var(--space-4);
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

**Step 6: Create main.js entry point**

```javascript
// js/main.js
// ES Module entry point - progressive enhancement only
// Core content works without JavaScript

console.log('Autonomous Dev Kit site loaded');

// Feature detection
const supportsModules = 'noModule' in document.createElement('script');
if (!supportsModules) {
  console.warn('ES Modules not fully supported');
}
```

**Step 7: Open in browser and verify**

Run: `open index.html` (macOS) or `xdg-open index.html` (Linux)
Expected: Dark page with monospace font, header visible, no console errors

**Step 8: Commit**

```bash
git add index.html css/ js/
git commit -m "feat: scaffold project with design system foundation

- Add semantic HTML shell with accessibility (skip link, landmarks)
- Add CSS reset, variables (design tokens), base styles
- Configure JetBrains Mono font, dark terminal color palette
- Add JS entry point with ES Modules"
```

---

### Task 1.2: Header Component

**Parallel:** no
**Blocked by:** Task 1.1
**Owned files:** `css/components/header.css`

**Files:**
- Create: `css/components/header.css`
- Modify: `index.html` (add stylesheet link)
- Modify: `css/base.css` (import header styles)

**Step 1: Create header styles**

```css
/* css/components/header.css */
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: var(--bg-primary);
  border-bottom: 1px solid var(--border-color);
}

.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: var(--max-width);
  margin: 0 auto;
  padding: var(--space-4);
  height: 60px;
}

.nav__logo {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--text-primary);
  letter-spacing: -0.02em;
}

.nav__logo:hover {
  color: var(--accent-primary);
}

.nav__github {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-4);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-sm);
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  transition: all var(--transition-fast);
}

.nav__github:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
  box-shadow: 0 0 10px var(--glow-color);
}

/* Account for fixed header */
body {
  padding-top: 60px;
}
```

**Step 2: Link stylesheet in index.html**

Add after base.css:
```html
<link rel="stylesheet" href="css/components/header.css">
```

**Step 3: Verify in browser**

Run: Refresh browser
Expected: Fixed header with logo left, GitHub link right, terminal styling

**Step 4: Commit**

```bash
git add css/components/header.css index.html
git commit -m "feat: add styled header component with fixed positioning"
```

---

### Task 1.3: Footer Component

**Parallel:** no
**Blocked by:** Task 1.2
**Owned files:** `css/components/footer.css`

**Files:**
- Create: `css/components/footer.css`
- Modify: `index.html` (add stylesheet link)

**Step 1: Create footer styles**

```css
/* css/components/footer.css */
.site-footer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-16) var(--space-4);
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-color);
  text-align: center;
}

.site-footer p {
  color: var(--text-secondary);
  font-size: var(--font-size-sm);
}

.site-footer a {
  color: var(--accent-secondary);
  font-size: var(--font-size-sm);
}

.site-footer a:hover {
  color: var(--accent-primary);
}
```

**Step 2: Link stylesheet in index.html**

Add after header.css:
```html
<link rel="stylesheet" href="css/components/footer.css">
```

**Step 3: Verify in browser**

Expected: Footer visible at bottom with "Built with" text and GitHub link

**Step 4: Commit**

```bash
git add css/components/footer.css index.html
git commit -m "feat: add footer component"
```

---

## Phase 2: Landing Page

### Task 2.1: Hero Section Structure

**Parallel:** no
**Blocked by:** Task 1.3
**Owned files:** `css/pages/landing.css`

**Files:**
- Create: `css/pages/landing.css`
- Modify: `index.html` (add hero section, link stylesheet)

**Step 1: Create landing page styles**

```css
/* css/pages/landing.css */

/* Hero Section */
.hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 60px);
  padding: var(--space-8) var(--space-4);
  text-align: center;
  background: var(--bg-primary);
  background-image:
    radial-gradient(ellipse at top, rgba(0, 255, 136, 0.03) 0%, transparent 50%);
}

.hero__content {
  max-width: var(--content-width);
}

.hero__headline {
  font-size: var(--font-size-4xl);
  font-weight: 700;
  line-height: 1.2;
  color: var(--text-primary);
  margin-bottom: var(--space-6);
}

.hero__headline .accent {
  color: var(--accent-primary);
}

.hero__subhead {
  font-size: var(--font-size-xl);
  color: var(--text-secondary);
  margin-bottom: var(--space-8);
  line-height: 1.5;
}

.hero__cta {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-4) var(--space-8);
  background: var(--accent-primary);
  color: var(--bg-primary);
  font-size: var(--font-size-lg);
  font-weight: 600;
  border-radius: var(--border-radius-sm);
  transition: all var(--transition-fast);
}

.hero__cta:hover {
  color: var(--bg-primary);
  box-shadow: 0 0 20px var(--glow-color);
  transform: translateY(-2px);
}

/* Terminal preview placeholder */
.hero__terminal {
  width: 100%;
  max-width: 700px;
  margin-top: var(--space-12);
  background: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-md);
  overflow: hidden;
}

.terminal__header {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-4);
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border-color);
}

.terminal__dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--border-color);
}

.terminal__dot--red { background: #ff5f56; }
.terminal__dot--yellow { background: #ffbd2e; }
.terminal__dot--green { background: #27ca40; }

.terminal__body {
  padding: var(--space-4);
  min-height: 200px;
  font-size: var(--font-size-sm);
  text-align: left;
  color: var(--text-secondary);
}

.terminal__line {
  margin-bottom: var(--space-2);
}

.terminal__prompt {
  color: var(--accent-primary);
}

.terminal__command {
  color: var(--text-primary);
}

.terminal__output {
  color: var(--text-secondary);
}

/* Responsive */
@media (max-width: 768px) {
  .hero__headline {
    font-size: var(--font-size-3xl);
  }

  .hero__subhead {
    font-size: var(--font-size-lg);
  }
}
```

**Step 2: Add hero HTML to index.html main**

```html
<main id="main">
  <section class="hero" aria-labelledby="hero-headline">
    <div class="hero__content">
      <h1 id="hero-headline" class="hero__headline">
        What AI coding tools <span class="accent">promised.</span><br>
        What this one <span class="accent">delivers.</span>
      </h1>
      <p class="hero__subhead">
        Hours of autonomous coding. Zero babysitting. Code that ships.
      </p>
      <a href="https://github.com/thetreygoff/autonomous-dev-kit" class="hero__cta" target="_blank" rel="noopener">
        View on GitHub &rarr;
      </a>
    </div>

    <div class="hero__terminal" role="img" aria-label="Terminal showing Autonomous Dev Kit in action">
      <div class="terminal__header">
        <span class="terminal__dot terminal__dot--red"></span>
        <span class="terminal__dot terminal__dot--yellow"></span>
        <span class="terminal__dot terminal__dot--green"></span>
      </div>
      <div class="terminal__body">
        <div class="terminal__line">
          <span class="terminal__prompt">$ </span>
          <span class="terminal__command">claude "Build a dashboard with auth"</span>
        </div>
        <div class="terminal__line terminal__output">
          Analyzing requirements...
        </div>
        <div class="terminal__line terminal__output">
          Creating implementation plan...
        </div>
        <div class="terminal__line terminal__output">
          [2h 34m] Building components...
        </div>
        <div class="terminal__line terminal__output">
          [2h 47m] Running tests... 47/47 passed
        </div>
        <div class="terminal__line terminal__output">
          [2h 52m] Code review complete. Shipping.
        </div>
        <div class="terminal__line">
          <span class="terminal__prompt">$ </span>
          <span class="terminal__command" style="animation: blink 1s infinite;">_</span>
        </div>
      </div>
    </div>
  </section>
</main>
```

**Step 3: Add blink animation to variables.css**

```css
@keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}
```

**Step 4: Link landing stylesheet**

Add to head:
```html
<link rel="stylesheet" href="css/pages/landing.css">
```

**Step 5: Verify in browser**

Expected: Full-viewport hero with headline, subhead, green CTA button, terminal mockup

**Step 6: Commit**

```bash
git add css/pages/landing.css css/variables.css index.html
git commit -m "feat: add hero section with terminal preview"
```

---

### Task 2.2: Fork Section (Path Selection)

**Parallel:** no
**Blocked by:** Task 2.1
**Owned files:** (extends `css/pages/landing.css`)

**Files:**
- Modify: `css/pages/landing.css` (add fork section styles)
- Modify: `index.html` (add fork section)

**Step 1: Add fork section styles to landing.css**

```css
/* Fork Section */
.fork {
  padding: var(--space-24) var(--space-4);
  background: var(--bg-secondary);
}

.fork__container {
  max-width: var(--max-width);
  margin: 0 auto;
}

.fork__heading {
  text-align: center;
  font-size: var(--font-size-2xl);
  color: var(--text-primary);
  margin-bottom: var(--space-12);
}

.fork__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-8);
}

.fork__card {
  display: flex;
  flex-direction: column;
  padding: var(--space-8);
  background: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-md);
  transition: all var(--transition-base);
}

.fork__card:hover {
  border-color: var(--accent-primary);
  box-shadow: 0 0 30px var(--glow-color);
  transform: translateY(-4px);
}

.fork__icon {
  font-size: var(--font-size-4xl);
  margin-bottom: var(--space-4);
}

.fork__title {
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--space-2);
}

.fork__description {
  color: var(--text-secondary);
  font-size: var(--font-size-base);
  margin-bottom: var(--space-6);
  flex-grow: 1;
}

.fork__link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  color: var(--accent-primary);
  font-weight: 500;
}

/* Responsive */
@media (max-width: 768px) {
  .fork__grid {
    grid-template-columns: 1fr;
  }
}
```

**Step 2: Add fork HTML after hero section**

```html
<section class="fork" aria-labelledby="fork-heading">
  <div class="fork__container">
    <h2 id="fork-heading" class="fork__heading">Choose your path</h2>
    <div class="fork__grid">
      <a href="vibe-coder.html" class="fork__card">
        <span class="fork__icon" aria-hidden="true">&#x2728;</span>
        <h3 class="fork__title">I want AI to build for me</h3>
        <p class="fork__description">
          See how it works. See what it built. Copy three commands and start shipping.
        </p>
        <span class="fork__link">
          Get started &rarr;
        </span>
      </a>
      <a href="dev.html" class="fork__card">
        <span class="fork__icon" aria-hidden="true">&#x2699;</span>
        <h3 class="fork__title">I want to understand & customize</h3>
        <p class="fork__description">
          Architecture. Protocol. Extension points. Make it yours.
        </p>
        <span class="fork__link">
          Dive deeper &rarr;
        </span>
      </a>
    </div>
  </div>
</section>
```

**Step 3: Verify in browser**

Expected: Two-column card layout below hero, cards hover with green glow

**Step 4: Commit**

```bash
git add css/pages/landing.css index.html
git commit -m "feat: add fork section with path selection cards"
```

---

## Phase 3: Vibe Coder Path

### Task 3.1: Vibe Coder Page Structure

**Parallel:** no
**Blocked by:** Task 2.2
**Owned files:** `vibe-coder.html`, `css/pages/vibe-coder.css`

**Files:**
- Create: `vibe-coder.html`
- Create: `css/pages/vibe-coder.css`

**Step 1: Create vibe-coder.html**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Get started with Autonomous Dev Kit - AI that builds for you.">
  <title>Get Started | Autonomous Dev Kit</title>
  <link rel="stylesheet" href="css/reset.css">
  <link rel="stylesheet" href="css/variables.css">
  <link rel="stylesheet" href="css/base.css">
  <link rel="stylesheet" href="css/components/header.css">
  <link rel="stylesheet" href="css/components/footer.css">
  <link rel="stylesheet" href="css/pages/vibe-coder.css">
  <script type="module" src="js/main.js" defer></script>
</head>
<body>
  <a href="#main" class="skip-link">Skip to main content</a>
  <header class="site-header">
    <nav class="nav" aria-label="Main navigation">
      <a href="/" class="nav__logo">Autonomous Dev Kit</a>
      <a href="https://github.com/thetreygoff/autonomous-dev-kit" class="nav__github" target="_blank" rel="noopener">GitHub</a>
    </nav>
  </header>

  <main id="main">
    <!-- Breadcrumb -->
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="/">Home</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">Get Started</span>
    </nav>

    <!-- Page Hero -->
    <section class="page-hero">
      <h1 class="page-hero__title">You describe it. It builds it. You ship it.</h1>
      <p class="page-hero__subtitle">No configuration. No babysitting. Just working software.</p>
    </section>

    <!-- How It Works -->
    <section class="how-it-works" aria-labelledby="how-heading">
      <div class="container">
        <h2 id="how-heading" class="section-heading">How it works</h2>
        <div class="steps">
          <div class="step">
            <span class="step__number">1</span>
            <h3 class="step__title">Describe what you want</h3>
            <p class="step__description">Write a simple description of your project. No special syntax needed.</p>
          </div>
          <div class="step">
            <span class="step__number">2</span>
            <h3 class="step__title">It creates a plan</h3>
            <p class="step__description">The kit analyzes your description and creates a detailed implementation plan.</p>
          </div>
          <div class="step">
            <span class="step__number">3</span>
            <h3 class="step__title">It builds autonomously</h3>
            <p class="step__description">Write code, run tests, fix issues, review quality. Hours of work, zero babysitting.</p>
          </div>
          <div class="step">
            <span class="step__number">4</span>
            <h3 class="step__title">You ship it</h3>
            <p class="step__description">Review the finished product and deploy. Working software, ready to go.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Quick Start -->
    <section class="quickstart" aria-labelledby="quickstart-heading">
      <div class="container">
        <h2 id="quickstart-heading" class="section-heading">Quick start</h2>
        <p class="quickstart__intro">Three commands. That's it.</p>
        <div class="code-block">
          <div class="code-block__header">
            <span>Terminal</span>
            <button class="code-block__copy" data-copy aria-label="Copy to clipboard">Copy</button>
          </div>
          <pre class="code-block__body"><code><span class="code-comment"># Clone the kit to your Claude config</span>
git clone https://github.com/thetreygoff/autonomous-dev-kit ~/.claude

<span class="code-comment"># Go to your project (or create a new one)</span>
cd your-project

<span class="code-comment"># Tell Claude what to build</span>
claude "Read AUTONOMOUS_BUILD_CLAUDE.md and build [your idea]"</code></pre>
        </div>
      </div>
    </section>

    <!-- Examples Gallery -->
    <section class="examples" aria-labelledby="examples-heading">
      <div class="container">
        <h2 id="examples-heading" class="section-heading">What it's built</h2>
        <div class="examples__grid">
          <article class="example-card">
            <div class="example-card__image" style="background: var(--bg-tertiary);"></div>
            <div class="example-card__content">
              <h3 class="example-card__title">Dashboard App</h3>
              <p class="example-card__description">Full-stack dashboard with auth, charts, and real-time data.</p>
              <span class="example-card__badge">Built in 3h</span>
            </div>
          </article>
          <article class="example-card">
            <div class="example-card__image" style="background: var(--bg-tertiary);"></div>
            <div class="example-card__content">
              <h3 class="example-card__title">CLI Tool</h3>
              <p class="example-card__description">Command-line utility with subcommands, config, and tests.</p>
              <span class="example-card__badge">Built in 1.5h</span>
            </div>
          </article>
          <article class="example-card">
            <div class="example-card__image" style="background: var(--bg-tertiary);"></div>
            <div class="example-card__content">
              <h3 class="example-card__title">API Service</h3>
              <p class="example-card__description">REST API with validation, auth, and database integration.</p>
              <span class="example-card__badge">Built in 2h</span>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
      <div class="container">
        <h2>Ready to try it?</h2>
        <div class="cta-section__buttons">
          <a href="https://github.com/thetreygoff/autonomous-dev-kit" class="btn btn--primary" target="_blank" rel="noopener">
            View on GitHub &rarr;
          </a>
          <a href="dev.html" class="btn btn--secondary">
            See how it works under the hood &rarr;
          </a>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <p>Built with the Autonomous Dev Kit</p>
    <a href="https://github.com/thetreygoff/autonomous-dev-kit" target="_blank" rel="noopener">GitHub</a>
  </footer>
</body>
</html>
```

**Step 2: Create vibe-coder.css**

```css
/* css/pages/vibe-coder.css */

/* Breadcrumb */
.breadcrumb {
  padding: var(--space-4);
  max-width: var(--max-width);
  margin: 0 auto;
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}

.breadcrumb a {
  color: var(--accent-secondary);
}

.breadcrumb a:hover {
  color: var(--accent-primary);
}

.breadcrumb span[aria-hidden] {
  margin: 0 var(--space-2);
}

/* Page Hero */
.page-hero {
  padding: var(--space-16) var(--space-4);
  text-align: center;
  background: var(--bg-primary);
}

.page-hero__title {
  font-size: var(--font-size-3xl);
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--space-4);
}

.page-hero__subtitle {
  font-size: var(--font-size-lg);
  color: var(--text-secondary);
}

/* Section Heading */
.section-heading {
  font-size: var(--font-size-2xl);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--space-8);
  text-align: center;
}

/* How It Works */
.how-it-works {
  padding: var(--space-16) var(--space-4);
  background: var(--bg-secondary);
}

.steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-6);
  max-width: var(--max-width);
  margin: 0 auto;
}

.step {
  text-align: center;
  padding: var(--space-6);
}

.step__number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  background: var(--accent-primary);
  color: var(--bg-primary);
  font-size: var(--font-size-xl);
  font-weight: 700;
  border-radius: 50%;
  margin-bottom: var(--space-4);
}

.step__title {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--space-2);
}

.step__description {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  line-height: 1.6;
}

/* Quick Start */
.quickstart {
  padding: var(--space-16) var(--space-4);
  background: var(--bg-primary);
}

.quickstart__intro {
  text-align: center;
  font-size: var(--font-size-lg);
  color: var(--text-secondary);
  margin-bottom: var(--space-8);
}

/* Code Block */
.code-block {
  max-width: var(--content-width);
  margin: 0 auto;
  background: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-md);
  overflow: hidden;
}

.code-block__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-3) var(--space-4);
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border-color);
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}

.code-block__copy {
  padding: var(--space-1) var(--space-3);
  background: transparent;
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-sm);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.code-block__copy:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.code-block__body {
  padding: var(--space-4);
  margin: 0;
  overflow-x: auto;
}

.code-block__body code {
  background: none;
  padding: 0;
}

.code-comment {
  color: var(--text-secondary);
}

/* Examples Gallery */
.examples {
  padding: var(--space-16) var(--space-4);
  background: var(--bg-secondary);
}

.examples__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-6);
  max-width: var(--max-width);
  margin: 0 auto;
}

.example-card {
  background: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-md);
  overflow: hidden;
  transition: all var(--transition-base);
}

.example-card:hover {
  border-color: var(--accent-primary);
  transform: translateY(-4px);
}

.example-card__image {
  height: 160px;
}

.example-card__content {
  padding: var(--space-4);
}

.example-card__title {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--space-2);
}

.example-card__description {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  margin-bottom: var(--space-3);
}

.example-card__badge {
  display: inline-block;
  padding: var(--space-1) var(--space-2);
  background: rgba(0, 255, 136, 0.1);
  color: var(--accent-primary);
  font-size: var(--font-size-xs);
  border-radius: var(--border-radius-sm);
}

/* CTA Section */
.cta-section {
  padding: var(--space-16) var(--space-4);
  text-align: center;
  background: var(--bg-primary);
}

.cta-section h2 {
  font-size: var(--font-size-2xl);
  color: var(--text-primary);
  margin-bottom: var(--space-8);
}

.cta-section__buttons {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-4);
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  padding: var(--space-4) var(--space-8);
  font-size: var(--font-size-base);
  font-weight: 600;
  border-radius: var(--border-radius-sm);
  transition: all var(--transition-fast);
}

.btn--primary {
  background: var(--accent-primary);
  color: var(--bg-primary);
}

.btn--primary:hover {
  color: var(--bg-primary);
  box-shadow: 0 0 20px var(--glow-color);
  transform: translateY(-2px);
}

.btn--secondary {
  background: transparent;
  color: var(--accent-secondary);
  border: 1px solid var(--border-color);
}

.btn--secondary:hover {
  border-color: var(--accent-secondary);
  color: var(--accent-primary);
}

/* Responsive */
@media (max-width: 1024px) {
  .steps {
    grid-template-columns: repeat(2, 1fr);
  }

  .examples__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .page-hero__title {
    font-size: var(--font-size-2xl);
  }

  .steps {
    grid-template-columns: 1fr;
  }

  .examples__grid {
    grid-template-columns: 1fr;
  }
}
```

**Step 3: Verify in browser**

Open: `vibe-coder.html`
Expected: Complete page with all sections, proper responsive behavior

**Step 4: Commit**

```bash
git add vibe-coder.html css/pages/vibe-coder.css
git commit -m "feat: add vibe-coder path page with how-it-works, quickstart, examples"
```

---

## Phase 4: Developer Path

### Task 4.1: Developer Page Structure

**Parallel:** yes (can run in parallel with Task 3.1 if separate engineers)
**Blocked by:** Task 2.2
**Owned files:** `dev.html`, `css/pages/dev.css`

**Files:**
- Create: `dev.html`
- Create: `css/pages/dev.css`

**Step 1: Create dev.html**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Autonomous Dev Kit architecture, protocol, and customization.">
  <title>Architecture & Customization | Autonomous Dev Kit</title>
  <link rel="stylesheet" href="css/reset.css">
  <link rel="stylesheet" href="css/variables.css">
  <link rel="stylesheet" href="css/base.css">
  <link rel="stylesheet" href="css/components/header.css">
  <link rel="stylesheet" href="css/components/footer.css">
  <link rel="stylesheet" href="css/pages/dev.css">
  <script type="module" src="js/main.js" defer></script>
</head>
<body>
  <a href="#main" class="skip-link">Skip to main content</a>
  <header class="site-header">
    <nav class="nav" aria-label="Main navigation">
      <a href="/" class="nav__logo">Autonomous Dev Kit</a>
      <a href="https://github.com/thetreygoff/autonomous-dev-kit" class="nav__github" target="_blank" rel="noopener">GitHub</a>
    </nav>
  </header>

  <main id="main">
    <!-- Breadcrumb -->
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="/">Home</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">Architecture</span>
    </nav>

    <!-- Page Hero -->
    <section class="page-hero">
      <h1 class="page-hero__title">Orchestrator, not implementer</h1>
      <p class="page-hero__subtitle">Understand the architecture. Extend the system. Make it yours.</p>
    </section>

    <!-- Architecture Overview -->
    <section class="architecture" aria-labelledby="arch-heading">
      <div class="container">
        <h2 id="arch-heading" class="section-heading">Architecture overview</h2>
        <div class="architecture__diagram">
          <pre class="ascii-diagram" aria-label="Architecture diagram showing orchestrator model">
┌─────────────────────────────────────────────────────────┐
│                 YOU (Claude/Orchestrator)               │
│         Coordinates, delegates, synthesizes             │
├─────────────────────────────────────────────────────────┤
│  SKILLS (conversation context)                          │
│  ├── /writing-plans      → Implementation plans         │
│  ├── /debugging-systematic → Root cause analysis        │
│  ├── /autonomous-loop    → Keeps working until done     │
│  └── spawn → AGENTS (isolated execution)                │
├─────────────────────────────────────────────────────────┤
│  AGENTS (subprocesses)                                  │
│  ├── plan-executor       → Implements plans             │
│  ├── tdd-implementer     → Test-driven development      │
│  ├── code-reviewer       → Quality review               │
│  └── debugger            → Bug investigation            │
├─────────────────────────────────────────────────────────┤
│  EXTERNAL AIs (review & verification)                   │
│  ├── /codex              → OpenAI second opinion        │
│  └── /gemini             → Google second opinion        │
└─────────────────────────────────────────────────────────┘
          </pre>
        </div>
        <div class="architecture__layers">
          <div class="layer">
            <h3 class="layer__title">Skills</h3>
            <p class="layer__description">Invoked in conversation. Handle workflows, spawn agents. Context-aware.</p>
          </div>
          <div class="layer">
            <h3 class="layer__title">Agents</h3>
            <p class="layer__description">Isolated subprocesses. Single responsibility. Fresh context each spawn.</p>
          </div>
          <div class="layer">
            <h3 class="layer__title">Rules</h3>
            <p class="layer__description">Auto-loaded constraints. No invocation needed. Always enforced.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- The Protocol -->
    <section class="protocol" aria-labelledby="protocol-heading">
      <div class="container">
        <h2 id="protocol-heading" class="section-heading">The autonomous build protocol</h2>
        <div class="protocol__flow">
          <pre class="ascii-diagram" aria-label="Protocol flow diagram">
SPEC → PLAN → ┌──────────────────────────────────────┐ → SHIP
              │  IMPLEMENT                           │
              │      ↓                               │
              │  TYPECHECK → LINT → BUILD → TEST    │
              │      ↓                               │
              │  REVIEW (Claude + Codex + Gemini)   │
              │      ↓                               │
              │  FIX → SLOP REMOVAL → COMMIT        │
              │      ↓                               │
              │  [repeat until quality gates pass]  │
              └──────────────────────────────────────┘
          </pre>
        </div>
        <div class="protocol__gates">
          <h3>Quality gates</h3>
          <div class="code-block">
            <pre class="code-block__body"><code>npm run typecheck && npm run lint && npm run build && npm run test</code></pre>
          </div>
          <p class="protocol__note">Every gate must pass before review. Review must pass before commit. The Stop hook prevents premature completion.</p>
        </div>
      </div>
    </section>

    <!-- Multi-Model Orchestration -->
    <section class="multi-model" aria-labelledby="multi-heading">
      <div class="container">
        <h2 id="multi-heading" class="section-heading">Multi-model orchestration</h2>
        <p class="multi-model__intro">Three state-of-the-art models. Different perspectives. Better code.</p>

        <div class="models__grid">
          <div class="model-card">
            <h3 class="model-card__title">Claude (Orchestrator)</h3>
            <p class="model-card__description">Primary brain. Plans, implements, coordinates. Has conversation context.</p>
          </div>
          <div class="model-card">
            <h3 class="model-card__title">Codex (OpenAI)</h3>
            <p class="model-card__description">Second opinion. Fresh eyes on bugs, reviews, specs.</p>
            <code class="model-card__invoke">/codex "Review this implementation"</code>
          </div>
          <div class="model-card">
            <h3 class="model-card__title">Gemini (Google)</h3>
            <p class="model-card__description">Third perspective. Different training, different insights.</p>
            <code class="model-card__invoke">/gemini "Find edge cases in this"</code>
          </div>
        </div>

        <div class="checkpoints">
          <h3>Mandatory review checkpoints</h3>
          <table class="checkpoints__table">
            <thead>
              <tr>
                <th>Checkpoint</th>
                <th>Reviewer</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>After implementation</td>
                <td>Claude (code-reviewer)</td>
                <td>Quality, patterns, bugs</td>
              </tr>
              <tr>
                <td>Before major commit</td>
                <td>Codex or Gemini</td>
                <td>Fresh perspective</td>
              </tr>
              <tr>
                <td>After test failures</td>
                <td>Codex</td>
                <td>Debug assistance</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Customization -->
    <section class="customization" aria-labelledby="custom-heading">
      <div class="container">
        <h2 id="custom-heading" class="section-heading">Customization</h2>

        <div class="custom__section">
          <h3>Directory structure</h3>
          <div class="code-block">
            <pre class="code-block__body"><code>~/.claude/
├── agents/           # Subprocesses with isolated context
│   ├── plan-executor.md
│   └── debugger.md
├── skills/           # Conversation-level workflows
│   ├── writing-plans/
│   └── debugging-systematic/
├── rules/            # Auto-loaded constraints
│   └── verification-standards.md
└── CLAUDE.md         # Global instructions</code></pre>
          </div>
        </div>

        <div class="custom__section">
          <h3>Writing a custom agent</h3>
          <div class="code-block">
            <pre class="code-block__body"><code># agents/my-agent.md
You are a specialized agent for [purpose].

## Your Role
[What this agent does]

## Process
1. [Step 1]
2. [Step 2]
3. [Return result to orchestrator]

## Constraints
- [Constraint 1]
- [Constraint 2]</code></pre>
          </div>
        </div>

        <div class="custom__section">
          <h3>Writing a custom skill</h3>
          <div class="code-block">
            <pre class="code-block__body"><code># skills/my-skill/index.md
# My Skill

## Overview
[What this skill does]

## When to Use
[Trigger conditions]

## Process
[Workflow steps]

## Example
[Usage example]</code></pre>
          </div>
        </div>
      </div>
    </section>

    <!-- Quick Start -->
    <section class="quickstart" aria-labelledby="quickstart-heading">
      <div class="container">
        <h2 id="quickstart-heading" class="section-heading">Quick start</h2>
        <div class="code-block">
          <div class="code-block__header">
            <span>Terminal</span>
            <button class="code-block__copy" data-copy aria-label="Copy to clipboard">Copy</button>
          </div>
          <pre class="code-block__body"><code><span class="code-comment"># Clone the kit to your Claude config</span>
git clone https://github.com/thetreygoff/autonomous-dev-kit ~/.claude

<span class="code-comment"># Explore the structure</span>
ls -la ~/.claude/agents/
ls -la ~/.claude/skills/
cat ~/.claude/CLAUDE.md

<span class="code-comment"># Start building</span>
cd your-project
claude "Read AUTONOMOUS_BUILD_CLAUDE.md and build [your idea]"</code></pre>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
      <div class="container">
        <h2>Dive deeper</h2>
        <div class="cta-section__buttons">
          <a href="https://github.com/thetreygoff/autonomous-dev-kit" class="btn btn--primary" target="_blank" rel="noopener">
            Explore the repo &rarr;
          </a>
          <a href="vibe-coder.html" class="btn btn--secondary">
            Just want to use it? &rarr;
          </a>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <p>Built with the Autonomous Dev Kit</p>
    <a href="https://github.com/thetreygoff/autonomous-dev-kit" target="_blank" rel="noopener">GitHub</a>
  </footer>
</body>
</html>
```

**Step 2: Create dev.css**

```css
/* css/pages/dev.css */

/* Breadcrumb */
.breadcrumb {
  padding: var(--space-4);
  max-width: var(--max-width);
  margin: 0 auto;
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}

.breadcrumb a {
  color: var(--accent-secondary);
}

.breadcrumb a:hover {
  color: var(--accent-primary);
}

.breadcrumb span[aria-hidden] {
  margin: 0 var(--space-2);
}

/* Page Hero */
.page-hero {
  padding: var(--space-16) var(--space-4);
  text-align: center;
  background: var(--bg-primary);
}

.page-hero__title {
  font-size: var(--font-size-3xl);
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--space-4);
}

.page-hero__subtitle {
  font-size: var(--font-size-lg);
  color: var(--text-secondary);
}

/* Section Heading */
.section-heading {
  font-size: var(--font-size-2xl);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--space-8);
}

/* Architecture Section */
.architecture {
  padding: var(--space-16) var(--space-4);
  background: var(--bg-secondary);
}

.architecture__diagram {
  max-width: var(--content-width);
  margin: 0 auto var(--space-12);
}

.ascii-diagram {
  background: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-md);
  padding: var(--space-4);
  overflow-x: auto;
  font-size: var(--font-size-sm);
  line-height: 1.4;
  color: var(--accent-primary);
}

.architecture__layers {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-6);
  max-width: var(--max-width);
  margin: 0 auto;
}

.layer {
  padding: var(--space-6);
  background: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-md);
  text-align: center;
}

.layer__title {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--accent-primary);
  margin-bottom: var(--space-2);
}

.layer__description {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}

/* Protocol Section */
.protocol {
  padding: var(--space-16) var(--space-4);
  background: var(--bg-primary);
}

.protocol__flow {
  max-width: var(--content-width);
  margin: 0 auto var(--space-8);
}

.protocol__gates {
  max-width: var(--content-width);
  margin: 0 auto;
}

.protocol__gates h3 {
  font-size: var(--font-size-lg);
  color: var(--text-primary);
  margin-bottom: var(--space-4);
}

.protocol__note {
  margin-top: var(--space-4);
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}

/* Multi-Model Section */
.multi-model {
  padding: var(--space-16) var(--space-4);
  background: var(--bg-secondary);
}

.multi-model__intro {
  text-align: center;
  font-size: var(--font-size-lg);
  color: var(--text-secondary);
  margin-bottom: var(--space-8);
}

.models__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-6);
  max-width: var(--max-width);
  margin: 0 auto var(--space-12);
}

.model-card {
  padding: var(--space-6);
  background: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-md);
}

.model-card__title {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--space-2);
}

.model-card__description {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  margin-bottom: var(--space-3);
}

.model-card__invoke {
  display: block;
  font-size: var(--font-size-sm);
  color: var(--accent-primary);
  background: var(--bg-secondary);
  padding: var(--space-2);
  border-radius: var(--border-radius-sm);
}

.checkpoints {
  max-width: var(--content-width);
  margin: 0 auto;
}

.checkpoints h3 {
  font-size: var(--font-size-lg);
  color: var(--text-primary);
  margin-bottom: var(--space-4);
}

.checkpoints__table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--font-size-sm);
}

.checkpoints__table th,
.checkpoints__table td {
  padding: var(--space-3) var(--space-4);
  text-align: left;
  border-bottom: 1px solid var(--border-color);
}

.checkpoints__table th {
  color: var(--text-secondary);
  font-weight: 500;
}

.checkpoints__table td {
  color: var(--text-primary);
}

/* Customization Section */
.customization {
  padding: var(--space-16) var(--space-4);
  background: var(--bg-primary);
}

.custom__section {
  max-width: var(--content-width);
  margin: 0 auto var(--space-12);
}

.custom__section:last-child {
  margin-bottom: 0;
}

.custom__section h3 {
  font-size: var(--font-size-lg);
  color: var(--text-primary);
  margin-bottom: var(--space-4);
}

/* Code Block (shared with vibe-coder, duplicate for standalone) */
.code-block {
  background: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-md);
  overflow: hidden;
}

.code-block__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-3) var(--space-4);
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border-color);
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}

.code-block__copy {
  padding: var(--space-1) var(--space-3);
  background: transparent;
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-sm);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.code-block__copy:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.code-block__body {
  padding: var(--space-4);
  margin: 0;
  overflow-x: auto;
}

.code-block__body code {
  background: none;
  padding: 0;
}

.code-comment {
  color: var(--text-secondary);
}

/* Quick Start */
.quickstart {
  padding: var(--space-16) var(--space-4);
  background: var(--bg-secondary);
}

/* CTA Section */
.cta-section {
  padding: var(--space-16) var(--space-4);
  text-align: center;
  background: var(--bg-primary);
}

.cta-section h2 {
  font-size: var(--font-size-2xl);
  color: var(--text-primary);
  margin-bottom: var(--space-8);
}

.cta-section__buttons {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-4);
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  padding: var(--space-4) var(--space-8);
  font-size: var(--font-size-base);
  font-weight: 600;
  border-radius: var(--border-radius-sm);
  transition: all var(--transition-fast);
}

.btn--primary {
  background: var(--accent-primary);
  color: var(--bg-primary);
}

.btn--primary:hover {
  color: var(--bg-primary);
  box-shadow: 0 0 20px var(--glow-color);
  transform: translateY(-2px);
}

.btn--secondary {
  background: transparent;
  color: var(--accent-secondary);
  border: 1px solid var(--border-color);
}

.btn--secondary:hover {
  border-color: var(--accent-secondary);
  color: var(--accent-primary);
}

/* Responsive */
@media (max-width: 1024px) {
  .architecture__layers {
    grid-template-columns: 1fr;
  }

  .models__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .page-hero__title {
    font-size: var(--font-size-2xl);
  }

  .ascii-diagram {
    font-size: var(--font-size-xs);
  }
}
```

**Step 3: Verify in browser**

Open: `dev.html`
Expected: Complete dev page with architecture diagram, protocol flow, multi-model section, customization examples

**Step 4: Commit**

```bash
git add dev.html css/pages/dev.css
git commit -m "feat: add developer path page with architecture, protocol, customization docs"
```

---

## Phase 5: JavaScript Enhancements

### Task 5.1: Copy to Clipboard Functionality

**Parallel:** no
**Blocked by:** Task 4.1
**Owned files:** `js/clipboard.js`

**Files:**
- Create: `js/clipboard.js`
- Modify: `js/main.js` (import clipboard module)

**Step 1: Create clipboard.js**

```javascript
// js/clipboard.js
// Progressive enhancement: copy functionality for code blocks

export function initClipboard() {
  const copyButtons = document.querySelectorAll('[data-copy]');

  copyButtons.forEach(button => {
    button.addEventListener('click', async () => {
      const codeBlock = button.closest('.code-block');
      const code = codeBlock?.querySelector('code');

      if (!code) return;

      const text = code.textContent || '';

      try {
        await navigator.clipboard.writeText(text);

        // Visual feedback
        const originalText = button.textContent;
        button.textContent = 'Copied!';
        button.style.color = 'var(--accent-primary)';

        setTimeout(() => {
          button.textContent = originalText;
          button.style.color = '';
        }, 2000);
      } catch (err) {
        console.error('Failed to copy:', err);
        button.textContent = 'Failed';
        setTimeout(() => {
          button.textContent = 'Copy';
        }, 2000);
      }
    });
  });
}
```

**Step 2: Update main.js to import clipboard**

```javascript
// js/main.js
import { initClipboard } from './clipboard.js';

// Initialize progressive enhancements
document.addEventListener('DOMContentLoaded', () => {
  initClipboard();
});
```

**Step 3: Test copy functionality**

1. Open vibe-coder.html or dev.html
2. Click "Copy" button on code block
3. Paste in text editor
Expected: Code text appears in clipboard

**Step 4: Commit**

```bash
git add js/clipboard.js js/main.js
git commit -m "feat: add copy-to-clipboard functionality for code blocks"
```

---

### Task 5.2: Smooth Scroll for Anchor Links

**Parallel:** yes
**Blocked by:** Task 5.1
**Owned files:** `js/smooth-scroll.js`

**Files:**
- Create: `js/smooth-scroll.js`
- Modify: `js/main.js` (import smooth-scroll module)

**Step 1: Create smooth-scroll.js**

```javascript
// js/smooth-scroll.js
// Progressive enhancement: smooth scroll for anchor links

export function initSmoothScroll() {
  // Respect reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

      // Update URL without triggering scroll
      history.pushState(null, '', targetId);
    });
  });
}
```

**Step 2: Update main.js**

```javascript
// js/main.js
import { initClipboard } from './clipboard.js';
import { initSmoothScroll } from './smooth-scroll.js';

document.addEventListener('DOMContentLoaded', () => {
  initClipboard();
  initSmoothScroll();
});
```

**Step 3: Commit**

```bash
git add js/smooth-scroll.js js/main.js
git commit -m "feat: add smooth scroll for anchor links (respects reduced motion)"
```

---

## Phase 6: Performance & Polish

### Task 6.1: Critical CSS Inline

**Parallel:** no
**Blocked by:** Task 5.2
**Owned files:** (modifies existing HTML files)

**Files:**
- Modify: `index.html` (add inline critical CSS)
- Modify: `vibe-coder.html` (add inline critical CSS)
- Modify: `dev.html` (add inline critical CSS)

**Step 1: Create critical CSS snippet**

Add this inside `<head>` before other stylesheets:

```html
<style>
  /* Critical CSS - above the fold styles */
  :root {
    --bg-primary: #0a0a0a;
    --text-primary: #e0e0e0;
    --accent-primary: #00ff88;
  }
  body {
    font-family: 'JetBrains Mono', monospace;
    background: var(--bg-primary);
    color: var(--text-primary);
    margin: 0;
  }
  .site-header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    background: var(--bg-primary);
    border-bottom: 1px solid #333;
    padding: 1rem;
    z-index: 100;
  }
</style>
```

**Step 2: Add to all HTML files**

Insert the critical CSS style block in index.html, vibe-coder.html, and dev.html

**Step 3: Commit**

```bash
git add index.html vibe-coder.html dev.html
git commit -m "perf: add critical CSS inline for faster first paint"
```

---

### Task 6.2: Font Loading Optimization

**Parallel:** yes
**Blocked by:** Task 6.1
**Owned files:** (modifies `css/base.css`)

**Files:**
- Modify: `css/base.css` (optimize font loading)

**Step 1: Update font import with display swap**

Replace the font import in base.css:

```css
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap');
```

**Step 2: Add font-display fallback**

Add after the import:

```css
/* Font fallback for offline/slow connections */
@font-face {
  font-family: 'JetBrains Mono Fallback';
  src: local('Courier New'), local('Courier'), local(monospace);
  font-display: swap;
}
```

**Step 3: Commit**

```bash
git add css/base.css
git commit -m "perf: optimize font loading with display swap"
```

---

### Task 6.3: Add Meta Tags & OG Data

**Parallel:** yes
**Blocked by:** Task 6.1
**Owned files:** (modifies existing HTML files)

**Files:**
- Modify: `index.html` (add OG tags)
- Modify: `vibe-coder.html` (add OG tags)
- Modify: `dev.html` (add OG tags)

**Step 1: Add Open Graph tags to index.html head**

```html
<!-- Open Graph -->
<meta property="og:title" content="Autonomous Dev Kit">
<meta property="og:description" content="What AI coding tools promised. What this one delivers.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://thetreygoff.github.io/autonomous-dev-kit-site/">
<!-- Twitter -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Autonomous Dev Kit">
<meta name="twitter:description" content="What AI coding tools promised. What this one delivers.">
<!-- Theme -->
<meta name="theme-color" content="#0a0a0a">
```

**Step 2: Add similar tags to vibe-coder.html and dev.html**

Adjust title/description for each page.

**Step 3: Commit**

```bash
git add index.html vibe-coder.html dev.html
git commit -m "feat: add Open Graph and Twitter meta tags"
```

---

### Task 6.4: Favicon & Touch Icons

**Parallel:** yes
**Blocked by:** none
**Owned files:** `favicon.svg`

**Files:**
- Create: `favicon.svg`
- Modify: all HTML files (add favicon link)

**Step 1: Create simple SVG favicon**

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="4" fill="#0a0a0a"/>
  <text x="16" y="22" font-family="monospace" font-size="18" font-weight="bold" fill="#00ff88" text-anchor="middle">&gt;_</text>
</svg>
```

**Step 2: Add favicon link to all HTML files**

```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```

**Step 3: Commit**

```bash
git add favicon.svg index.html vibe-coder.html dev.html
git commit -m "feat: add terminal-style SVG favicon"
```

---

## Phase 7: Final Verification

### Task 7.1: Accessibility Audit

**Parallel:** no
**Blocked by:** Task 6.4
**Owned files:** none (verification only)

**Steps:**

1. Run Lighthouse accessibility audit on each page
2. Check keyboard navigation works on all interactive elements
3. Verify skip link works
4. Test with screen reader (VoiceOver on macOS)
5. Check color contrast ratios

Expected: Accessibility score > 90 on all pages

**Step 6: Document any issues found**

If issues found, create tasks to fix them.

**Step 7: Commit any fixes**

```bash
git add -A
git commit -m "fix: accessibility improvements from audit"
```

---

### Task 7.2: Performance Audit

**Parallel:** yes
**Blocked by:** Task 6.4
**Owned files:** none (verification only)

**Steps:**

1. Run Lighthouse performance audit
2. Check total page weight (target: <50KB)
3. Verify no render-blocking resources
4. Check First Contentful Paint < 1.5s

**Commands:**
```bash
# Check file sizes
du -sh *.html css/*.css js/*.js
find . -name "*.css" -o -name "*.js" -o -name "*.html" | xargs wc -c | tail -1
```

Expected: Total < 50KB, Performance score > 90

---

### Task 7.3: Cross-Browser Testing

**Parallel:** yes
**Blocked by:** Task 6.4
**Owned files:** none (verification only)

**Steps:**

1. Test in Chrome, Firefox, Safari
2. Test mobile viewport (375px width)
3. Test tablet viewport (768px width)
4. Verify all hover states work
5. Verify copy button works

Document any issues and create fix tasks if needed.

---

## Owned Files Validation

Run before parallel execution:

```bash
rg '\*\*Owned files:\*\*' /Users/treygoff/Code/autonomous-dev-kit-site/docs/plans/2025-01-11-site-implementation.md \
  | sed 's/.*\*\*Owned files:\*\* *//' \
  | tr ',' '\n' \
  | sed 's/`//g' \
  | sed 's/^[[:space:]]*//;s/[[:space:]]*$//' \
  | grep -v '^$' \
  | sort \
  | uniq -d
```

If any duplicates appear, adjust task ownership before parallelizing.

---

## Summary

| Phase | Tasks | Can Parallelize |
|-------|-------|-----------------|
| 1. Foundation | 1.1-1.3 | Sequential |
| 2. Landing | 2.1-2.2 | Sequential |
| 3. Vibe Path | 3.1 | After 2.2 |
| 4. Dev Path | 4.1 | After 2.2 (parallel with 3.1) |
| 5. JavaScript | 5.1-5.2 | 5.2 after 5.1 |
| 6. Polish | 6.1-6.4 | 6.2, 6.3, 6.4 after 6.1 |
| 7. Verification | 7.1-7.3 | All parallel |

**Total estimated time:** 4-6 hours autonomous execution
**Critical path:** Tasks 1.1 → 1.2 → 1.3 → 2.1 → 2.2 → 3.1/4.1 → 5.1 → 5.2 → 6.1 → 7.x
