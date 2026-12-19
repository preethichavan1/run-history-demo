# Run history demo

A small practice project for the "Make history more actionable" ticket. It shows a bar chart of test runs per day, using fake data, and adds the two features from the ticket:

1. **Click a bar** to see a table of that day's runs.
2. **Drag across the chart** to pick a date range and see the passed, failed and total counts.

It uses:

- **React**, a library for building web pages out of components
- **TypeScript**, which is JavaScript with types that catch mistakes early
- **Vite**, a tool that runs the project on your computer and reloads the page when you save a file
- **Recharts**, a React library for charts

You don't need to know any of these yet. The steps below go from an empty computer to a working demo.

---

## Part 1: Install the tools (once per computer)

### Step 1. Install Node.js

Node.js runs JavaScript on your computer. It comes with **npm**, which downloads libraries like React and Recharts.

1. Go to https://nodejs.org
2. Download the version marked **LTS** (long-term support) and run the installer. Keep the default options.
3. Open a terminal:
   - **Windows:** press the Start key, type `PowerShell`, and open it.
   - **Mac:** press Cmd + Space, type `Terminal`, and open it.
4. Type these two commands and press Enter after each:

   ```
   node -v
   npm -v
   ```

   Each one should print a version number, like `v24.11.0` and `11.6.0`. The first number after `v` must be **22.12 or higher**; if it is lower, install the newer LTS. If you see "command not found", close the terminal, open a new one and try again. If it still fails, restart your computer.

### Step 2. Install Git (optional, but useful)

Git saves versions of your code so you can undo mistakes. You don't need it to run this demo, but you will need it for real work.

1. Go to https://git-scm.com/downloads and install it with the default options.
2. In a new terminal, check it:

   ```
   git --version
   ```

### Step 3. Install a code editor

Install **Visual Studio Code** from https://code.visualstudio.com. It is free and works well with TypeScript.

---

## Part 2: Run the demo

### Step 4. Put the project on your computer

Unzip `run-history-demo.zip` somewhere easy to find, like your Documents folder. You should get a folder called `run-history-demo` with `package.json` and a `src` folder inside.

### Step 5. Open the folder in a terminal

In the terminal, move into the folder with `cd` ("change directory"). For example:

- **Windows:** `cd $HOME\Documents\run-history-demo`
- **Mac:** `cd ~/Documents/run-history-demo`

Tip: in VS Code you can choose **File > Open Folder**, pick `run-history-demo`, and then open **Terminal > New Terminal**. That terminal already starts in the right folder.

### Step 6. Install the project's libraries

```
npm install
```

This reads `package.json` and downloads React, Recharts and the rest into a new `node_modules` folder. It takes a minute the first time. Warnings are normal. Only stop if you see the word `ERR!`.

### Step 7. Start the app

```
npm run dev
```

You should see something like:

```
  VITE ready in 300 ms
  ➜  Local:   http://localhost:5173/
```

Open http://localhost:5173 in your browser. Leave the terminal open: closing it stops the app. To stop it on purpose, click in the terminal and press **Ctrl + C**.

---

## Part 3: Check that it works

The fake data is the same every time, so you should see exactly these results.

1. **The chart.** 14 bars from 12-01 to 12-14. Green is passed runs, red is failed runs.
2. **Click a bar.** Click the bar for **12-03**. A table titled "Runs on 2026-12-03" appears with **6 runs** (5 passed, 1 failed).
3. **Drag a range.** Press the mouse down on **12-04**, hold it, move to **12-09**, and let go. A blue box covers those days and the panel shows **28 passed, 10 failed, 38 total**.
4. **Clear.** Click **Clear** to hide the panel.
5. **Live reload.** Open `src/App.tsx` in VS Code, change the text `Run history` to `My run history`, and save. The browser updates by itself.

If all five work, the project is a success.

---

## How the code works

There are only two files to read, both in `src`.

### `src/data.ts`: the fake data

- `makeRuns()` creates 4 to 9 runs for each of 14 days. Each run has a date, a time, a status (`pass` or `fail`) and a duration.
- `summarizeByDay()` counts the passes and fails for each day. The chart draws one bar from each of these daily counts.

In the real History tab, this file would be replaced by a call to the API that returns real runs.

### `src/App.tsx`: the page

- **The chart** is a Recharts `BarChart` with two stacked `Bar`s, one for passed and one for failed.
- **Click and drag use the same three mouse events** on the chart:
  - `onMouseDown` remembers the day where you pressed the mouse (`dragStart`).
  - `onMouseMove` updates the day the mouse is over now (`dragEnd`).
  - `onMouseUp` decides what happened. If the start and end day are the same, it was a **click**, so we save `selectedDay`. If they are different, it was a **drag**, so we save `selectedRange`.
- **The blue box** is a Recharts `ReferenceArea` drawn from `x1` to `x2`, the first and last day of the range.
- **The table and the counts** are plain React. We `filter` the runs to the selected day or range and count how many have each status.

`useState` is how a React component remembers values. When you call a setter like `setSelectedDay(...)`, React draws the page again with the new value.

### Other files you can ignore for now

- `src/main.tsx` starts React and puts `App` on the page.
- `index.html` is the single HTML page that loads everything.
- `package.json` lists the libraries and the `npm run` commands.
- `vite.config.ts` and the `tsconfig` files are settings for Vite and TypeScript.

---

## Useful commands

| Command | What it does |
| --- | --- |
| `npm install` | Downloads the libraries. Run it once, and again if `package.json` changes. |
| `npm run dev` | Starts the app at http://localhost:5173 and reloads on save. |
| `npm run build` | Checks the TypeScript for errors and makes a production version in `dist`. |
| `npm run preview` | Serves the `dist` version so you can look at it. |

## Common problems

- **`npm` is not recognized / command not found:** Node.js isn't installed, or the terminal was open before you installed it. Open a new terminal.
- **`Could not read package.json`:** the terminal is in the wrong folder. Run `cd` into `run-history-demo` (Step 5).
- **`Port 5173 is in use`:** the app is already running in another terminal. Use that one, or stop it with Ctrl + C. Vite may also pick another port like 5174; use the address it prints.
- **The page is blank:** look at the terminal and the browser's console (press F12, then click **Console**) for a red error message.

## Next steps toward the real ticket

- Swap the fake data in `data.ts` for the real runs from the History tab's API.
- Check the ticket text for details this demo guesses at, like which columns the runs table needs and whether a click should open a run's details.
- Add a way to select a range without a mouse (for example two date pickers), so keyboard users can use it too.
