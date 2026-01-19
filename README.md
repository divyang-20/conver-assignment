
# Inter-City Cab Management System

## Overview

This project is a simple, modular inter-city cab management system implemented in Node.js (JavaScript) using Object-Oriented Programming (OOP) principles.

The system allows:

Registering cabs
* Onboarding multiple cities
* Booking cabs based on availability
* Managing cab states (IDLE, ON_TRIP)
* Ensuring fair cab allocation (longest idle cab first)
* Tracking cab state history

## Features Implemented

### Core Features

* Register cabs
* Add multiple cities
* Change cab city (only when IDLE)
* Change cab state using a state machine
* Book cabs based on availability
* Prevent double booking
* Fair allocation (longest idle cab)

### Bonus Features

* Cab state history tracking
* Idle time analytics
* City demand analysis

## How to Run the Code

### Prerequisites

* Node.js (v14+ recommended)

### Steps

1. Clone or download the repository
2. Navigate to the project root
3. Run the following command:
```bash
node index.js
```

## Design Highlights

* Clean OOP design
* Separation of concerns
* Extensible architecture
* Deterministic test cases
* No external dependencies