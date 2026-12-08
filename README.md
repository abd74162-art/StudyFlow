# StudyFlow

A responsive academic planner for students, built with HTML, CSS and vanilla JavaScript. It runs without a backend, account, external libraries or paid services.

## Features

- Dashboard with course performance, upcoming exams and task progress.
- Courses: create, edit, delete, search, assign credits and colors.
- Tasks: create, edit, delete, mark complete, filter by status or priority.
- Exams: schedule, edit, delete, search, filter and view date countdowns.
- Grades: enter scores and calculate weighted course results and credit-weighted final average.
- Settings: change display name, switch light/dark mode, export/import JSON backups, clear or restore demo data.
- LocalStorage persistence, responsive layout and keyboard-accessible native dialogs.

## Run locally (Windows)

Extract the ZIP and open the `StudyFlow` folder in VS Code. Open a terminal inside that folder and run either command (depending on your Python installation):

```powershell
py -m http.server 8000
```

```powershell
python -m http.server 8000
```

Open <http://localhost:8000> in a browser. Stop the server with Ctrl+C. Alternatively use VS Code's Live Server extension. A local HTTP server is recommended because `file://` localStorage behavior varies between browsers and pages.

## Upload to GitHub

Create a new **empty** repository named `StudyFlow` on GitHub (do not initialize with a README). In the project folder, run:

```bash
git init
git add .
git commit -m "Initial StudyFlow release"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/StudyFlow.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username. If Git asks for your identity, configure `git config --global user.name "Your Name"` and `git config --global user.email "your-email@example.com"` before committing. Authenticate with GitHub when prompted.

To publish, open the repository's **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save. GitHub will display the published URL after deployment. For a normal public project repository, the URL is typically `https://YOUR_USERNAME.github.io/StudyFlow/`.

## Grade calculations

- Final course score = midterm × 0.30 + assignment × 0.20 + final × 0.50.
- Current score uses the entered assessments, normalized by the sum of their weights.
- Final average is weighted by credits and excludes courses with missing scores.
- These are demonstration weights, not an official university grading or GPA policy.

## Project structure

```text
StudyFlow/
├── index.html
├── courses.html
├── tasks.html
├── exams.html
├── grades.html
├── settings.html
├── css/style.css
├── js/storage.js
├── js/app.js
├── assets/favicon.svg
├── .nojekyll
├── .gitignore
└── README.md
```

## Data and limitations

The first visit loads fictional demo data; clear it from Settings or edit the entries. Data is stored in the current browser and origin only: it is not shared between devices or between localhost and GitHub Pages. Export backups before clearing browser data. There is no login, cloud database or server-side synchronization. No personal data is sent by the app. The UI is in English. All styling is custom CSS rather than Bootstrap to keep the project self-contained.

## Ideas for future development

- FastAPI and SQL database backend
- Authentication and synchronized accounts
- Custom grading weights and official university GPA rules
- Calendar view and notifications
