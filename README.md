# MMA Handbag (MERN + React Native)

Handbag assignment implementation from `Assignment - Handbag.pdf`, built with:

- `M` MongoDB + Mongoose
- `E` Express.js
- `R` React Native (Expo)
- `N` Node.js

## What is implemented

- Home screen with handbag list from API
- Brand filter and search by handbag name
- Cost shown in descending order (from backend)
- Percent off shown as percentage
- Gender highlighted with icon badge
- Detail screen with full info + ratings + grouped rating bars + comments
- Favorite actions from Home and Detail
- Favorites screen with search, remove one, remove all
- Bottom tab navigation
- Favorites cached in AsyncStorage per user for quick screen switching
- Handbag data synced from `MOCKAPI_URL` or local seed (from PDF)

## Project structure

```
mma/
  mobile/   # Expo React Native app
  server/   # Express + MongoDB API
```

## 1) Backend setup

Create env file:

```bash
copy server\\.env.example server\\.env
```

Required:

- A running MongoDB instance (local or Atlas)
- Update `MONGODB_URI` in `server/.env`

Quick local Mongo with Docker:

```bash
docker compose up -d
```

Optional:

- `MOCKAPI_URL`: if set, server syncs handbags from mockapi
- `SYNC_ON_START=true`: force re-sync on every server start

Run backend:

```bash
npm run dev:server
```

Server default URL: `http://localhost:5000`

## 2) Mobile setup

Install deps if needed:

```bash
npm install --prefix mobile
```

Set API URL before starting Expo:

### Android Emulator

```bash
$env:EXPO_PUBLIC_API_URL="http://10.0.2.2:5000/api"
npm run android
```

### iOS Simulator / Web

```bash
$env:EXPO_PUBLIC_API_URL="http://localhost:5000/api"
npm run dev:mobile
```

For real devices, replace `localhost` with your computer LAN IP.

## Root scripts

- `npm run dev` -> run server + Expo together
- `npm run dev:server` -> run Express server only
- `npm run dev:mobile` -> run Expo only
- `npm run android` -> open Android target
- `npm run web` -> open Expo web
