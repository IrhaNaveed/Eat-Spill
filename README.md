# Eat & Split

A little React app I built while practicing React fundamentals — split bills with your friends and keep track of who owes who.

## What it does

- Add friends (name, avatar, starting balance)
- Pick a friend and split a bill with them
- Balances update automatically depending on who paid

## Why I built this

This is a classic "split bill" project a lot of people build while learning React — I used it to get more comfortable with things like lifting state up, controlled forms, and passing props/handlers between components.

## Running it locally

```bash
git clone https://github.com/IrhaNaveed/Eat-Spill.git
cd Eat-Spill
npm install
npm start
```

Then open http://localhost:3000

## Scripts

- `npm start` - run in dev mode
- `npm test` - run tests
- `npm run build` - production build

## Files

- `App.js` - main state + layout
- `FriendList.js` / `Friend.js` - the friends list
- `AddFriend.js` - form to add a friend
- `SpillBill.js` - form to split a bill with a selected friend
- `Button.js` - reusable button
