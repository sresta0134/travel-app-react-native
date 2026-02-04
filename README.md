# 🌍 Pack your bags: React Native Travel Explorer

A beautiful, lightweight travel discovery application built with **React Native** and **Expo**. This app allows users to browse top travel destinations and view detailed information about each location using a seamless stack navigation interface.

![GitHub License](https://img.shields.io/badge/license-MIT-blue.svg)
![React Native](https://img.shields.io/badge/React_Native-20232A?style=flat&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=flat&logo=expo&logoColor=white)

## ✨ Features

- **Destination Feed**: Browse a curated list of stunning travel spots with high-quality images.
- **Smooth Navigation**: Utilizes `@react-navigation/native-stack` for fluid transitions between screens.
- **Dynamic Details**: Dedicated detail pages for every location featuring descriptions and full-scale imagery.
- **Responsive UI**: Optimized for both iOS and Android platforms using Safe Area contexts.


Follow these steps to get the project running locally on your machine.

### Prerequisites

* **Node.js** (LTS version recommended)
* **Expo Go** app on your mobile device (to preview the app)
* **npm** or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone [https://github.com/your-username/travel-app-react-native.git](https://github.com/your-username/travel-app-react-native.git)
   cd travel-app-react-native
2. Install dependencies
    npm install
3. Start the project
   npx expo start
4. Run on your device

Scan the QR Code using the Expo Go app (Android) or the Camera app (iOS).

🛠 Tech Stack
Framework: React Native

Workflow Tool: Expo

Navigation: React Navigation

Icons & Images: Unsplash API (for demo imagery)

├── src/
│   ├── screens/
│   │   ├── HomeScreen.js    # Destination list feed
│   │   └── DetailsScreen.js # Expanded destination info
├── App.js                   # Root component & Navigation Setup
├── package.json             # Dependencies and scripts
└── README.md                # Project documentation
