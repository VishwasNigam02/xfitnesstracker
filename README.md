# Health And Fitness Tracker

A React app for tracking the calories you eat and burn, with charts of your progress.

**Live demo:** https://xfitnesstracker-pearl.vercel.app

## Features

- **Daily data:** add, edit and delete entries with a date, calorie intake, calories burned and a short description.
- **Weekly Health Trends:** a bar chart of the last 7 calendar days, today included. Entries for the same day are added up, and the chart is hidden when that week has no entries.
- **Overall Data:** a pie chart that compares all the calories eaten and burned.
- **Recent Health Statistics:** every entry, with the newest day first.
- **Saved data:** entries stay after a page refresh.
- **Responsive layout:** works on desktop, tablet and mobile screens.

Your data stays in your own browser. Nothing is sent to a server.

## Built with

| Package | Used for |
| --- | --- |
| [React](https://react.dev) (Create React App) | User interface |
| [Recharts](https://recharts.org) | Bar and pie charts |
| [react-modal](https://reactcommunity.org/react-modal/) | Add and edit form |
| [React Icons](https://react-icons.github.io/react-icons/) | Icons |

## Run it locally

You need [Node.js](https://nodejs.org) 18 or later.

```bash
git clone https://github.com/VishwasNigam02/xfitnesstracker.git
cd xfitnesstracker
npm install
npm start
```

The app opens at http://localhost:3000. To create a production build, run `npm run build`.

## Project structure

```
src/
├── index.js                  Starts the app and sets up the modal
├── App.js                    Holds the entries, and all the actions on them
├── App.css                   Styles, including the tablet and mobile layouts
├── healthData.js             Works out the weekly and overall totals
├── useLocalStorage.js        useState that also saves to localStorage
└── components/
    ├── HealthModal.js        The form for adding and editing
    ├── RecordList.js         The list of entries
    ├── WeeklyChart.js        Bar chart of the last 7 days
    └── OverallChart.js       Pie chart of all the entries
```

Entries are saved in `localStorage` under the key `healthAndFitness`.
