# Matrimony SEO Website - Development Guide

## Introduction

Welcome to the Matrimony SEO Website project.

This document explains:

* Project architecture
* Folder structure
* Development rules
* Coding standards
* Reusable component guidelines
* How to add new pages and sections

Every developer must read this document before contributing to the project.

---

# Project Purpose

This project is responsible only for the public-facing website.

Its primary goals are:

* Search Engine Optimization (SEO)
* Public content display
* Brand awareness
* Marketing pages
* Dynamic content pages

This project is NOT responsible for:

* User dashboard
* User profile management
* User search functionality
* User messaging
* Admin panel
* Relationship manager portal

Those features belong to separate applications.

---

# Technology Stack

### Frontend

* Next.js (App Router)
* JavaScript
* Tailwind CSS

### API Communication

* Axios

---

# Project Structure

```txt id="4dr37r"
src
│
├── app
├── components
├── services
├── lib
├── assets
├── hooks
├── utils
└── styles
```

---

# Folder Responsibilities

Understanding folder responsibilities is extremely important.

Never place code in the wrong folder.

---

# app

Location:

```txt id="b0rxl4"
src/app
```

Purpose:

Contains application routes and pages.

Examples:

```txt id="ycy5kk"
app
├── page.js
├── about
│   └── page.js
├── contact
│   └── page.js
└── [slug]
    └── page.js
```

Rules:

✅ Create route pages here.

✅ Create metadata here.

❌ Do not place reusable components here.

❌ Do not place API calls here.

❌ Do not place utility functions here.

Think of pages as containers that assemble reusable sections.

Example:

```jsx id="c02j1s"
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
    </>
  );
}
```

---

# components

Location:

```txt id="guz77g"
src/components
```

Purpose:

Contains all reusable UI.

Structure:

```txt id="yzf0bi"
components
├── layout
├── sections
└── ui
```

---

# components/layout

Purpose:

Contains layout-related reusable components.

Examples:

```txt id="bhj6wr"
Container.jsx
Section.jsx
Navbar.jsx
Footer.jsx
```

---

## Container.jsx

Purpose:

Controls website width and horizontal spacing.

Usage:

```jsx id="j0a5d7"
<Container>
  Content
</Container>
```

Benefits:

* Consistent page width
* Consistent padding
* Easy future updates

---

## Section.jsx

Purpose:

Controls vertical spacing between sections.

Usage:

```jsx id="l5n56v"
<Section>
  Content
</Section>
```

Benefits:

* Consistent spacing
* Easy design updates

---

## Navbar.jsx

Purpose:

Website navigation.

Contains:

* Logo
* Navigation links
* Login button
* Signup button

Should not contain page-specific logic.

---

## Footer.jsx

Purpose:

Website footer.

Contains:

* Copyright
* Links
* Company information

---

# components/sections

Purpose:

Contains large page sections.

Examples:

```txt id="jlwmol"
Hero.jsx
Features.jsx
AboutSection.jsx
FAQ.jsx
Testimonials.jsx
CTA.jsx
```

Rules:

Each file should represent one section.

Good:

```txt id="uq5jj0"
Hero Section
```

Bad:

```txt id="1c7q9n"
Hero + Features + Testimonials
```

One section = One component.

---

# components/ui

Purpose:

Contains reusable UI elements.

Examples:

```txt id="9krg8l"
Button.jsx
Card.jsx
Input.jsx
Badge.jsx
Modal.jsx
```

Rules:

If a component may be used multiple times, place it here.

Examples:

Good:

```txt id="f26bd6"
Reusable Button
Reusable Card
Reusable Input
```

Bad:

```txt id="kvowad"
HomepageButton.jsx
AboutButton.jsx
```

Never create duplicate UI.

---

# services

Location:

```txt id="0tlm89"
src/services
```

Purpose:

Contains all API communication.

Examples:

```txt id="3lx85r"
page.service.js
cms.service.js
contact.service.js
```

Rules:

✅ All API calls belong here.

❌ Never call APIs directly inside components.

Bad:

```jsx id="a5uj0e"
useEffect(() => {
  axios.get(...)
}, [])
```

Good:

```jsx id="89w91g"
import { getPageData } from "@/services/page.service";
```

Benefits:

* Easier maintenance
* Reusable APIs
* Cleaner components

---

# lib

Location:

```txt id="mdt2if"
src/lib
```

Purpose:

Project configuration.

Examples:

```txt id="v7m29x"
axios.js
constants.js
seo.js
```

---

## axios.js

Contains Axios configuration.

Example:

```js id="8hqhzw"
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

export default axiosInstance;
```

---

# assets

Location:

```txt id="jmjpdj"
src/assets
```

Purpose:

Stores static files.

Examples:

```txt id="gkv0vd"
assets
├── images
├── icons
└── videos
```

Rules:

All static assets must be organized properly.

Avoid random files in root folders.

---

# hooks

Location:

```txt id="2s4wde"
src/hooks
```

Purpose:

Reusable custom hooks.

Examples:

```txt id="v2u4wm"
useWindowSize.js
useScrollPosition.js
```

Rules:

Only reusable hooks belong here.

---

# utils

Location:

```txt id="75q5n5"
src/utils
```

Purpose:

Reusable helper functions.

Examples:

```txt id="e9gdhv"
formatDate.js
truncateText.js
generateSlug.js
```

Rules:

Utilities should be generic.

Avoid business-specific logic.

---

# Component Creation Rules

Before creating a component ask:

### Question 1

Can this component be reused?

If yes:

```txt id="u0gm7e"
components/ui
```

---

### Question 2

Is this an entire page section?

If yes:

```txt id="ahjnjm"
components/sections
```

---

### Question 3

Is this related to layout?

If yes:

```txt id="rjt3vc"
components/layout
```

---

# Page Development Process

Whenever creating a page:

Step 1

Create page route.

Example:

```txt id="5aw8k3"
app/about/page.js
```

Step 2

Create required sections.

Example:

```txt id="0jr8v5"
components/sections/AboutHero.jsx
components/sections/AboutContent.jsx
```

Step 3

Import sections inside page.

Example:

```jsx id="kgtv4p"
export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutContent />
    </>
  );
}
```

---

# State Management

For this project:

Use:

* useState
* useEffect

Avoid unnecessary global state.

Do NOT introduce Redux unless there is a genuine business requirement.

This is a marketing website, not a dashboard application.

---

# SEO Rules

Every page must include:

* Title
* Description
* Open Graph metadata

Use Next.js Metadata API.

Never skip metadata.

SEO is one of the primary goals of this project.

---

# Coding Principles

Always follow:

### Reusability

Write once.
Use many times.

### Simplicity

Prefer simple solutions.

### Separation of Concerns

Pages assemble components.

Components render UI.

Services call APIs.

Utilities provide helper functions.

Never mix responsibilities.

---

# Final Rule

Whenever you are unsure where a file belongs:

Ask yourself:

"Is this a Page, Section, Layout Component, UI Component, Service, Hook, Utility, or Asset?"

Every file in the project must belong to exactly one of those categories.

Following this structure will keep the project clean, scalable, maintainable, and easy for every developer to understand.
