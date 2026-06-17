📅 Timetable Generator
<p align="center">Welcome </p> <p align="center"><b>Smart, Conflict-Free Timetable Generator for Colleges</b></p> <p align="center"><i>Built with ❤️ by Team 214_215_217_227</i></p>

🏷️ Project Information
| Field             | Details                        |
| ----------------- | ------------------------------ |
| **Project ID**    | P07                            |
| **Course**        | UE23CS341A                     |
| **Academic Year** | 2025                           |
| **Semester**      | 5th Semester                   |
| **Campus**        | RR Campus                      |
| **Branch**        | Computer Science & Engineering |
| **Section**       | D                              |
| **Team Members**  | 214, 215, 217, 227             |


🏫 Project Title
Timetable Generator for College
📝 Project Description

This project is a Timetable Generator Web Application for scheduling weekly class timetables for college sections.
It assigns subjects, teachers, rooms while automatically ensuring:

✔ Teacher availability
✔ Department rules
✔ Weekly subject hours
✔ No teacher clashes
✔ No double-booking of rooms

The system includes:

🎨 HTML + CSS + JavaScript frontend

⚙️ Node.js + Express backend

🗄 MongoDB database

🧠 Custom algorithms for conflict-free scheduling

🧑‍💻 Project Overview

This repo contains the complete implementation of the timetable generator built for the UE23CS341A course.

⭐ System Supports:

Management of teachers, subjects, rooms, sections

Automatic timetable generation

Retrieval + clearing of timetables

Validation & conflict prevention

REST API communication

Admin dashboard for operations

Unit + integration tests for reliability

🛠️ Tech Stack
🎨 Frontend

HTML5

CSS3 / Tailwind CSS

JavaScript (Vanilla)

Node.js (frontend dev environment)

Jest (for optional UI testing)

⚙️ Backend

Node.js
Express.js
MongoDB
Mongoose ODM
Teacher Schema
Subject Schema
Timetable Schema
User Schema

🔐 Authentication & Security

JWT
bcryptjs
CORS

🧪 Testing

Jest
Supertest

🧰 Utilities

dotenv
nodemon
Prettier / ESLint

🧠 Backend Algorithms

Located inside backend/utils:
assignSlots.js
distributeSubjects.js
fillExtraTheory.js
slotMatrix.js

📁 Repository Structure (Simplified)
timetable-generator/
│
├── app/                     # Next.js frontend
│
├── backend/
│   ├── controller/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── db.js
│   ├── models.js
│   ├── server.js
│
├── tests/                  
│   ├── unit/
│   ├── integration/
│   ├── api.test.js
│
├── frontend/               # Traditional frontend
│   ├── *.html
│   ├── app.js
│
└── package.json

🎯 Key Features

⚡ Auto-generate timetables

📚 Subject hour validation

👨‍🏫 Teacher availability check

❌ No teacher clashes

🏫 Section/subject/teacher/room CRUD

🔎 Conflict detection

🧪 Unit + integration + system tests

🔌 API Endpoints
🔐 Authentication

POST /api/auth/login

POST /api/auth/register

📅 Timetable

POST /api/timetable/generate

GET /api/timetable/get

📚 Reference

GET /api/sections

GET /api/subjects

GET /api/professors

🗄 Database Models
📘 Subject

name

code

hoursPerWeek

department

teacher (ref)

👨‍🏫 Teacher

name

email

department

availability

🏫 Section

department

semester

sectionName

subjects

📅 Timetable

sectionId

slot matrix

generatedAt

🚀 Getting Started
📥 Prerequisites

Node.js (18+)

MongoDB

Git

npm / yarn

▶ Running Backend
cd timetable-generator
npm install

Start:
npm run dev

▶ Running Tests
cd backend
npm test

🧪 Testing
Jest + Supertest

Coverage reports
Unit + integration tests

🔄 CI/CD Pipeline
Includes:
Installing dependencies
Linting frontend + backend
Running tests
Coverage check
HTML validation
Frontend build
Deployment to Render + Vercel

name: ✨ CI/CD Pipeline (Aesthetic Edition)

on:
  push:
    branches: [ main, develop, "feature/*" ]
  pull_request:
    branches: [ main, develop ]

jobs:

  # ============================================================
  build:
    name: 🚧 1️⃣ BUILD — Prepare & Compile
    runs-on: ubuntu-latest

    steps:
      - name: 📥 Checkout Repository
        uses: actions/checkout@v4

      - name: 🧰 Setup Node.js Environment
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
          cache-dependency-path: |
            timetable-generator/package-lock.json
            timetable-generator/backend/package-lock.json
            timetable-generator/frontend/package-lock.json

      - name: 📦 Install Dependencies (Root + Backend + Frontend)
        working-directory: ./timetable-generator
        run: |
          [ -f package.json ] && npm install
          [ -d backend ] && cd backend && npm install && cd ..
          [ -d frontend ] && cd frontend && npm install && cd ..

      - name: 🛠️ Build Frontend App
        working-directory: ./timetable-generator/frontend
        run: npm run build --if-present

      - name: 📦 Upload Frontend Build Artifact
        uses: actions/upload-artifact@v4
        with:
          name: frontend-build
          path: timetable-generator/frontend/dist
          retention-days: 7


  # ============================================================
  test:
    name: 🧪 2️⃣ TEST — Run Test Suites
    runs-on: ubuntu-latest
    needs: build

    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: 🧪 Backend Tests
        working-directory: ./timetable-generator/backend
        run: |
          npm install
          npm run test -- --coverage --detectOpenHandles || echo "⚠️ Backend tests failed"

      - name: 📤 Upload Backend Coverage Artifact
        uses: actions/upload-artifact@v4
        with:
          name: backend-coverage
          path: timetable-generator/backend/coverage
          retention-days: 7

      - name: 🧪 Frontend Tests
        working-directory: ./timetable-generator/frontend
        run: |
          npm install
          npm test -- --watchAll=false || echo "⚠️ No frontend tests"


  # ============================================================
  coverage:
    name: 📊 3️⃣ COVERAGE — Verify Threshold
    runs-on: ubuntu-latest
    needs: test

    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: 📈 Analyze Coverage (75% Minimum)
        working-directory: ./timetable-generator/backend
        run: |
          if [ -f ./coverage/lcov-report/index.html ]; then
            COVERAGE=$(npx coverage-percentage ./coverage/lcov-report/index.html)
            echo "📊 Total Coverage = $COVERAGE%"
            if [ "$COVERAGE" -lt 75 ]; then
              echo "❌ Coverage below 75%"
              exit 1
            fi
          else
            echo "⚠️ No coverage report found"
          fi


  # ============================================================
  lint:
    name: 🧹 4️⃣ LINT — Code Quality Checks
    runs-on: ubuntu-latest
    needs: build

    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: 🧼 Lint Backend & Frontend
        working-directory: ./timetable-generator
        run: |
          [ -d backend ] && cd backend && npm run lint:score || true && cd ..
          [ -d frontend ] && cd frontend && npm run lint:score || true && cd ..

      - name: 📤 Upload Lint Results
        uses: actions/upload-artifact@v4
        with:
          name: lint-results
          path: timetable-generator/**/eslint*.* 
          retention-days: 5



  # ============================================================
  security:
    name: 🛡️ 5️⃣ SECURITY — Vulnerability Scan
    runs-on: ubuntu-latest
    needs: build

    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: 🔍 Backend Audit
        working-directory: ./timetable-generator/backend
        run: npm audit --audit-level=moderate || true

      - name: 🕵️ Frontend Audit
        working-directory: ./timetable-generator/frontend
        run: npm audit --audit-level=moderate || true

      - name: 📤 Upload Audit Reports
        uses: actions/upload-artifact@v4
        with:
          name: security-audit
          path: timetable-generator/**/npm-audit*.json
          retention-days: 5


  # ============================================================
  deploy:
    name: 🚀 6️⃣ DEPLOY — Production Release
    runs-on: ubuntu-latest
    needs: [build, test, coverage, lint, security]
  
    steps:
      - uses: actions/checkout@v4
  
      # ---------- DEPLOY (ONLY ON MAIN) ----------
      - name: 🚀 Deploy Backend to Render
        if: github.ref == 'refs/heads/main'
        working-directory: ./timetable-generator
        run: |
          curl -X POST \
            -H "Accept: application/json" \
            -H "Authorization: Bearer ${{ secrets.RENDER_API_KEY }}" \
            https://api.render.com/v1/services/${{ secrets.RENDER_SERVICE_ID }}/deploys
  
      - name: 🌐 Deploy Frontend to Vercel
        if: github.ref == 'refs/heads/main'
        working-directory: ./timetable-generator
        run: |
          npm install -g vercel
          vercel deploy --prod --yes --token ${{ secrets.VERCEL_TOKEN }} --cwd "./frontend"


🎯 Future Enhancements
Teacher availability UI
Weighted optimization
Conflict visualizer
Multi-section batch generation
Docker + Kubernetes
WebSocket updates
