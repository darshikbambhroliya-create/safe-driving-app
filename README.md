# 🚗 Safe Driving App

## Overview

Safe Driving App is a React Native mobile application built with Expo that uses device sensors to monitor driving behavior and generate a driving safety score in real time.

The application analyzes sensor data from the Accelerometer, Gyroscope, Device Motion, and Magnetometer to detect unsafe driving events such as harsh braking, aggressive acceleration, sharp turns, excessive device movement, and possible phone handling while driving.

The goal is to demonstrate how mobile sensors can be used in telematics, fleet management, insurance monitoring, and driver safety systems.

---

## Features

### Driving Session Management

* Start Drive
* End Drive
* Automatic session tracking
* Drive duration calculation

### Sensor Integration

* Accelerometer
* Gyroscope
* Device Motion
* Magnetometer (Compass)

### Event Detection

* Harsh Braking
* Harsh Acceleration
* Sharp Turns
* Aggressive Steering
* Excessive Device Movement
* Phone Handling Detection

### Driving Score System

* Initial Score: 100
* Event-based score deductions
* Safety rating generation

### Dashboard

* Driving status
* Current score
* Safety rating
* Session duration
* Event count
* Event breakdown

### Drive History

* Session date
* Duration
* Score
* Rating
* Total events

### UI Features

* Dark Theme
* Bottom Tab Navigation
* Real-time Sensor Monitoring
* Responsive Mobile Interface

---

## Tech Stack

* React Native
* Expo SDK
* Expo Router
* TypeScript
* Expo Sensors
* React Native Safe Area Context

---

## Sensor Thresholds

### Accelerometer

#### Harsh Braking

```text
acc.y < -2.5
```

Penalty:

```text
-5 Points
```

#### Harsh Acceleration

```text
acc.y > 2.5
```

Penalty:

```text
-5 Points
```

---

### Gyroscope

#### Sharp Turn

```text
|gyro.z| > 2
```

Penalty:

```text
-3 Points
```

#### Aggressive Steering

```text
|gyro.x| > 3 OR |gyro.y| > 3
```

Penalty:

```text
-4 Points
```

---

### Device Motion

#### Excessive Device Movement

```text
movement > 4
```

Penalty:

```text
-7 Points
```

#### Phone Handling

```text
movement > 8
```

Penalty:

```text
-10 Points
```

---

## Driving Score Rating

| Score    | Rating    |
| -------- | --------- |
| 90 - 100 | Excellent |
| 75 - 89  | Good      |
| 60 - 74  | Average   |
| 40 - 59  | Poor      |
| 0 - 39   | Dangerous |

---

## Folder Structure

```text
src
│
├── app
│   ├── _layout.tsx
│   └── (tabs)
│       ├── _layout.tsx
│       ├── index.tsx
│       ├── accelerometer.tsx
│       ├── gyroscope.tsx
│       ├── devicemotion.tsx
│       └── megnetometer.tsx
│
├── hooks
│   ├── use-Accelerometer.ts
│   ├── use-gyroscope.ts
│   ├── use-deviecemotion.ts
│   └── use-megnetometer.ts
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/darshikbambhroliya-create/safe-driving-app.git
```

Navigate to the project:

```bash
cd safe-driving-app
```

Install dependencies:

```bash
bun install
```

Start the project:

```bash
bunx expo start
```

---

## Future Improvements

* AsyncStorage persistence
* SQLite database support
* Route replay
* Event timeline
* Event heatmap
* AI-generated driving feedback
* Historical drive comparison
* GPS integration
* Cloud synchronization

---

## Author

Darshik Bambhroliya

Built using React Native, Expo Sensors, and TypeScript.
