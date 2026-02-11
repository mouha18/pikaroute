# EventDrop - Expo Router Demo

This project is a demonstration of my understanding of **Expo Router**, created while following along with a comprehensive tutorial.

## Tutorial Reference

This project was built following the Expo Router tutorial available at:
**https://www.youtube.com/playlist?list=PLsXDmrmFV_AT17JDf-otXSNE_eH7s0uDD**

## About This Project

EventDrop is a simplified frontend-only mobile application that showcases various Expo Router concepts including:

- **File-based routing** - Routes are defined by the folder structure
- **Nested layouts** - Auth layout, tabs layout, and nested stacks
- **Stack navigation** - For event details and modals
- **Tab navigation** - For main app sections
- **Modal presentations** - For create event forms
- **Protected routes** - Simulated role-based access (Attendee vs Organizer)
- **Dynamic routes** - Event details with `[id]` parameters
- **Context providers** - Global state management for mock data

## Features

### Attendee Features
- Browse and search events
- View event details
- Request to attend events
- View purchased tickets with QR codes

### Organizer Features
- Create new events
- View event requests
- Manage event listings

## Tech Stack

- **Framework:** Expo (React Native)
- **Routing:** Expo Router v6
- **Language:** TypeScript
- **State Management:** React Context

## Project Structure

```
app/
├── _layout.tsx           # Root layout with providers
├── (auth)/               # Auth screens (login, register)
│   ├── _layout.tsx
│   ├── login.tsx
│   └── register.tsx
├── (tabs)/               # Main app tabs
│   ├── _layout.tsx
│   ├── events/          # Events list
│   ├── saved/           # User's tickets
│   └── profile/         # User profile & role switch
├── event/[id]/          # Dynamic event details
└── modal/               # Modals (create event)
```

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npx expo start

# Run on web
npm run web

# Run on iOS (macOS only)
npm run ios

# Run on Android
npm run android
```

## Demo Accounts

The app includes demo accounts for testing:

- **Attendee** - Click "Attendee Demo" on login
- **Organizer** - Click "Organizer Demo" on login

Switch between roles in the Profile tab to see different features.

## License

This project is for educational purposes to demonstrate Expo Router skills.
