# BMI Calculator

A responsive BMI (Body Mass Index) Calculator built with React and Tailwind CSS.

## Features

- Calculate BMI using height and weight
- Instant BMI result display
- Health status detection:
  - Underweight
  - Healthy
  - Overweight
- Visual feedback using images
- Responsive and clean UI
- Built with React Hooks (`useState`)

---

## Technologies Used

- React
- Tailwind CSS
- JavaScript
- Vite

---

## BMI Formula

The BMI is calculated using:

:contentReference[oaicite:0]{index=0}

---

## Project Structure

```bash
src/
│
├── assets/
│   ├── fit.webp
│   ├── underweight.jpg
│   └── Peter_Griffin.png
│
├── App.jsx
├── App.css
└── main.jsx
```

---

## Installation

1. Clone the repository

```bash
git clone <your-repository-link>
```

2. Navigate to the project folder

```bash
cd bmi-calculator
```

3. Install dependencies

```bash
npm install
```

4. Start the development server

```bash
npm run dev
```

---

## How It Works

1. Enter height in centimeters
2. Enter weight in kilograms
3. Click **Calculate BMI**
4. The app:
   - Calculates BMI
   - Displays the BMI value
   - Shows the health category with an image

---

## BMI Categories

| BMI Range | Category |
|---|---|
| Below 18.5 | Underweight |
| 18.5 - 24.9 | Healthy |
| 25 and Above | Overweight |

---

## Learning Concepts Used

- React Functional Components
- React `useState`
- Event Handling
- Conditional Rendering
- Tailwind CSS Styling
- Form Handling
- JavaScript Calculations

---

## Future Improvements

- Add BMI chart visualization
- Add dark mode
- Add form validation
- Store BMI history
- Mobile-first enhancements

---

## Author

Created as a React practice project.