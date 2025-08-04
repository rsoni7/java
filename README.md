# GreenBank Sustainable Banking Platform

GreenBank is an innovative sustainable banking platform with an Angular (Carbon Design) frontend, Spring Boot backend, and integrated chatbot for conscious commerce and environmental impact tracking.

## Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js)
- [Java JDK](https://adoptopenjdk.net/) (v17 or higher recommended)
- [Apache Maven](https://maven.apache.org/) (v3.8+)
- [Angular CLI](https://angular.io/cli) (v16+):
  ```bash
  npm install -g @angular/cli
  ```

## Project Structure

- `/backend` — Spring Boot backend API (Java, Maven)
- `/chatbot` — Node.js chatbot server
- `/` (root) — Angular frontend (main UI)

---

## 1. Backend Setup (Spring Boot)

1. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Build and start the backend server:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```
   The backend will start on its configured port (default: `http://localhost:8080`).

---

## 2. Chatbot Setup

1. Open a new terminal window and navigate to the chatbot directory:
   ```bash
   cd chatbot
   ```
2. Install dependencies (only needed on first run or after changes):
   ```bash
   npm install
   ```
3. Start the chatbot server:
   ```bash
   npm start
   ```
   The chatbot will start on its configured port (default: `http://localhost:3000`).

---

## 3. Frontend Setup (Angular)

1. Open a new terminal window and navigate to the project root:
   ```bash
   cd <project-root>
   # Example:
   cd c:/Users/971347/OneDrive - Cognizant/Documents/Master_Vibe_Coding/vibe-banking-lab
   ```
2. Install frontend dependencies (only needed on first run or after changes):
   ```bash
   npm install
   ```
3. Start the Angular development server:
   ```bash
   npm start
   ```
4. Open your browser and go to:
   ```
   http://localhost:4200/
   ```

---

## Additional Notes
- Ensure the backend and chatbot servers are running before using features that require them in the Angular app.
- For environment-specific configuration, check the `proxy.conf.json` and Angular environment files.
- For troubleshooting, see logs in each service's terminal window.

---

## Code Generation
- To generate a new component:
  ```bash
  ng generate component component-name
  ```
- For other code scaffolding options:
  ```bash
  ng generate directive|pipe|service|class|guard|interface|enum|module
  ```

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page..

## Test Commit
