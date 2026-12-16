<p align="center">
  <img src="banner.png" alt="Front-End Web Projects banner" width="100%">
</p>

<h1 align="center">Front-End Web Projects</h1>

<p align="center">
  A hands-on collection of 30 browser-based projects built with HTML, CSS, and JavaScript.
</p>

## About

This repository documents my front-end development practice through small, interactive applications inspired by tutorials and learning exercises from **Bro Code** and **GeeksforGeeks**.

The projects are organized into two source folders:

- [`Bro Code - Yt`](./Bro%20Code%20-%20Yt) contains 10 projects following Bro Code tutorials.
- [`Geeks Projects`](./Geeks%20Projects) contains 20 practice projects based on GeeksforGeeks-style exercises.

No build system or package installation is required for the projects. They use plain HTML, CSS, and JavaScript and can be opened directly in a browser.

## Project Catalog

### Bro Code - Yt

| Project | Folder | Description |
|---|---|---|
| Calculator | [`Calculator app`](./Bro%20Code%20-%20Yt/Calculator%20app) | Performs basic arithmetic through an interactive calculator display. |
| Compound Interest Calculator | [`Compound Interest`](./Bro%20Code%20-%20Yt/Compound%20Interest) | Calculates a compound amount from principal, annual rate, time, and compounding frequency. |
| Dice Roller | [`Dice`](./Bro%20Code%20-%20Yt/Dice) | Rolls a selected number of dice and displays both numeric results and dice images. |
| Digital Clock | [`Digital Clock`](./Bro%20Code%20-%20Yt/Digital%20Clock) | Updates the current time every second in a 12-hour format. |
| Image Slider | [`Image Slider`](./Bro%20Code%20-%20Yt/Image%20Slider) | Displays a five-image gallery with automatic and manual navigation controls. |
| Password Generator | [`Password Generator`](./Bro%20Code%20-%20Yt/Password%20Generator) | Generates passwords from configurable lowercase, uppercase, numeric, and symbol character sets. |
| Rock-Paper-Scissors | [`Rock-Paper-Scissors`](./Bro%20Code%20-%20Yt/Rock-Paper-Scissors) | Plays Rock-Paper-Scissors against the computer and tracks player and computer scores. |
| Stopwatch | [`Stop Watch`](./Bro%20Code%20-%20Yt/Stop%20Watch) | Measures elapsed time with start, stop, and reset controls. |
| Temperature Converter | [`Temp-converter`](./Bro%20Code%20-%20Yt/Temp-converter) | Converts values between Celsius and Fahrenheit. |
| Weather App | [`Weather app`](./Bro%20Code%20-%20Yt/Weather%20app) | Searches a city through the OpenWeather API and shows temperature, humidity, description, and weather emoji. |

### Geeks Projects

| Project | Folder | Description |
|---|---|---|
| Analog Clock | [`Analog Clock`](./Geeks%20Projects/Analog%20Clock) | Updates hour, minute, and second hands using the current system time. |
| BMI Calculator | [`BMI Calc`](./Geeks%20Projects/BMI%20Calc) | Calculates body mass index from height and weight and displays the result. |
| Event Landing Page | [`Events`](./Geeks%20Projects/Events) | A multi-section conference page with event, schedule, speaker, and contact content. |
| GitHub Profile Finder | [`GitHub Profile Finder`](./Geeks%20Projects/GitHub%20Profile%20Finder) | Provides a GitHub username search interface for retrieving and displaying profile information. |
| Grade Calculator | [`Grade Calc`](./Geeks%20Projects/Grade%20Calc) | Includes grade and GPA-oriented calculators with fixed and dynamic subject inputs. |
| AI Image Generator | [`Image Generator`](./Geeks%20Projects/Image%20Generator) | Builds an image request interface and adds generated image results to the page. |
| Lorem Ipsum Generator | [`Lorem`](./Geeks%20Projects/Lorem) | Generates configurable placeholder text by paragraph count, word count, and HTML tag. |
| Mouse-Move Parallax | [`MouseMove`](./Geeks%20Projects/MouseMove) | Uses mouse movement to shift layered elements and create a parallax effect. |
| Neumorphism Login UI | [`Neumorphism`](./Geeks%20Projects/Neumorphism) | Presents a soft-style login interface with email and password fields. |
| Note-Taking App | [`Note Taking App`](./Geeks%20Projects/Note%20Taking%20App) | Provides controls for creating, saving, and deleting notes in the browser. |
| Parallax Page | [`Parallax`](./Geeks%20Projects/Parallax) | A layered page demonstrating scrolling and parallax-style sections. |
| Pay Role Management | [`Pay Role Management`](./Geeks%20Projects/Pay%20Role%20Management) | Calculates change and manages cash and bill amounts for a simple payment workflow. |
| Tutorial Portfolio | [`Portfolio`](./Geeks%20Projects/Portfolio) | A basic developer portfolio covering HTML, CSS, JavaScript, and PHP topics. |
| Personal Portfolio Website | [`Portfolio Website`](./Geeks%20Projects/Portfolio%20Website) | A full personal portfolio with profile, services, featured work, resume, and contact sections. |
| Multi-Step Progress Page | [`Progress`](./Geeks%20Projects/Progress) | Demonstrates a four-page progress flow with previous and next navigation. |
| Slide-Down Navigation Bar | [`Slide down Nav Bar`](./Geeks%20Projects/Slide%20down%20Nav%20Bar) | Shows or hides a navigation bar based on page scroll position. |
| Sliding Login/Register Page | [`Sliding Page`](./Geeks%20Projects/Sliding%20Page) | Switches between login and registration panels in a split interface. |
| Text-to-Speech Converter | [`Text to Speech`](./Geeks%20Projects/Text%20to%20Speech) | Converts entered text into browser speech using the Web Speech API. |
| Tip Calculator | [`Tip Calculcator`](./Geeks%20Projects/Tip%20Calculcator) | Calculates a tip and divides the total amount among a selected number of people. |
| Toast Notifications | [`Toast`](./Geeks%20Projects/Toast) | Displays submit, information, warning, and failed toast notification styles. |

## Technologies Used

- **HTML5** for structure and semantic content
- **CSS3** for layout, responsiveness, animations, and visual styles
- **JavaScript** for calculations, DOM updates, events, timers, randomness, and browser APIs
- **OpenWeather API** in the Weather App
- **Web Speech API** in the Text-to-Speech Converter

## Run a Project

1. Clone the repository:

   ```bash
   git clone https://github.com/41-b/Front-End-web-Projects.git
   cd Front-End-web-Projects
   ```

2. Open the folder of a project.
3. Open its primary `index.html` file in a browser. Some folders also contain alternate or tutorial-stage HTML files.

For a live-reload workflow, open the repository in VS Code and use an extension such as Live Server.

### Weather App Configuration

The Bro Code Weather App sends requests to OpenWeather. Before using it, replace the API key in:

```text
Bro Code - Yt/Weather app/index.js
```

with a valid key obtained from [OpenWeather](https://openweathermap.org/api). Keep the key out of public source control when adapting this project for a real deployment.

## Learning Areas

Together, these projects practice:

- DOM selection and element updates
- Event listeners and form handling
- Arrays, objects, and JavaScript functions
- Random values and basic game logic
- Timers and real-time clock displays
- CSS layout and responsive UI design
- API requests and JSON data
- Browser speech, storage, and navigation features
- Multi-step forms and interactive components

## Repository Structure

```text
Front-End-web-Projects/
├── Bro Code - Yt/       # 10 Bro Code tutorial projects
├── Geeks Projects/      # 20 GeeksforGeeks-style practice projects
├── banner.png           # Repository banner
└── README.md
```

## Learning Resources

- [Bro Code YouTube Channel](https://www.youtube.com/@BroCodez)
- [GeeksforGeeks](https://www.geeksforgeeks.org/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [OpenWeather API](https://openweathermap.org/api)
