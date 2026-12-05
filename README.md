# Fiscaly

**A responsive personal finance dashboard concept built with HTML, CSS, and vanilla JavaScript.**

Fiscaly is a frontend portfolio project exploring how a personal finance dashboard can present balances, income, expenses, spending categories, cash flow, and recent transactions in a clear interface. It includes a local demo-profile flow so visitors can personalize the dashboard with their name and initials without connecting to a backend service.

> **Project status:** Frontend demonstration only. All financial figures are sample data. Demo profiles are saved in the visitor's browser and are not real user accounts.

## Preview and core features

- Responsive dashboard layout for desktop, tablet, and mobile screens.
- Mobile hamburger navigation with a slide-down menu.
- Mobile menu includes the demo profile name, initials, theme switch, and switch-profile action.
- Light and dark themes, with the selected theme remembered in the browser.
- Create a local demo profile with a display name and email address.
- Continue with a demo profile saved in the same browser.
- Display the visitor's name and initials in the dashboard.
- Switch between locally saved demo profiles.
- Render financial summary cards, spending categories, transaction rows, and cash-flow bars from JavaScript data.
- Format financial values in US dollars (USD).

## Built with

- **HTML5** for semantic page structure.
- **CSS3** for layout, responsive design, themes, and interface styling.
- **Vanilla JavaScript (ES modules)** for navigation, demo-profile behaviour, theme switching, and dynamic rendering.
- **Browser storage** (`localStorage` and `sessionStorage`) for non-sensitive demo preferences and profile state.

No React, frontend framework, backend, database, authentication provider, package manager, or API key is required.

## Run the project locally

Because this project uses JavaScript ES modules, open it through a local web server rather than using a `file://` URL.

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Start the included `auth.html` page with the **Live Server** extension (or another static local server).
4. Create a demo profile with a display name and email address.
5. Fiscaly opens the dashboard and displays the saved name and initials.

You can also open the root `index.html` through the local server. When no demo profile is active, it redirects visitors to the welcome/profile page.

## Demo-profile behaviour and limitations

Fiscaly's profile flow is intentionally frontend-only:

- A visitor enters a name and email address to create a demo profile.
- The profile is stored in that browser's `localStorage`.
- The active demo profile ID is stored in `sessionStorage` for the current tab session.
- Returning visitors can continue with a profile saved in the same browser.
- Switching profile ends the active demo session while keeping the saved demo profile available in that browser.

**This is not secure authentication.** There are no passwords, identity verification, server-side sessions, or protected user records. Browser storage can be inspected, changed, or cleared by the person using the device. Profiles are not synchronized between devices or browsers. Do not enter sensitive personal information.

## Financial data

The balances, income, expenses, spending categories, chart values, and transactions are illustrative sample data stored in `js/data/demo-data.js`. They are shared demo figures, not separate financial records for each profile. Fiscaly does not connect to banks, process payments, execute trades, or provide financial advice.

## Project structure

```text
fiscaly/
├── index.html                 # Dashboard entry point
├── auth.html                  # Local demo-profile welcome page
├── README.md
├── .gitignore
├── css/
│   ├── style.css              # Main stylesheet imports
│   ├── layout.css             # Design tokens and page layout
│   ├── components.css         # Dashboard components and theme styles
│   ├── responsive.css         # Tablet, mobile, and menu styles
│   └── auth.css               # Welcome/profile page styles
└── js/
    ├── app.js                 # Dashboard application entry point
    ├── auth.js                # Demo-profile form interactions
    ├── auth-session.js        # Current demo-profile session helpers
    ├── profile-store.js       # Browser-based demo-profile storage
    ├── profile.js             # Name and initials rendering
    ├── theme.js               # Light/dark theme behaviour
    ├── navigation.js          # Desktop and mobile navigation
    ├── dashboard.js           # Dashboard data rendering
    ├── charts.js              # Cash-flow chart rendering
    └── data/
        └── demo-data.js       # Illustrative financial data
```

## Customization

- Change the sample balances, transactions, spending categories, and chart values in `js/data/demo-data.js`.
- Adjust shared colors and theme tokens in `css/layout.css` and `css/components.css`.
- Modify dashboard content and sections in `index.html`.
- Update the welcome/profile experience in `auth.html`, `css/auth.css`, and `js/auth.js`.
- Review `js/profile-store.js` for the local demo-profile storage behaviour.

## Possible future improvements

- Transaction filtering and a complete transaction history view.
- Data-driven income-versus-expense charting and date-range controls.
- Editable demo transactions, categories, and savings goals.
- More accessibility and cross-browser testing.
- Optional backend and database integration as a separate future learning stage.

## Author

Built by **Christian Sokari** as a frontend development and learning project.

## License

No license has been added yet. Unless a license is added, the source code remains under the default copyright terms; please ask before reusing it beyond viewing and evaluating the project.
