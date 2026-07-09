# Team Profile Directory

A multi-component React app built with Vite that renders a grid of team member profile cards from a static data file.

##  Live Demo
[View Live App]https://team-directory-sigma.vercel.app/ 

##  Features
- Displays 7 team member profile cards (name, role, age, location, skills)
- Admin badge shown conditionally for admin members
- Skill badges rendered dynamically for each member
- Follow button with callback function (prop drilling demo)
- Fully responsive, clean UI

##  Component Tree
```
App
 └── Section
      └── Card (uses children prop)
           └── TeamMember
                └── SkillBadge
```

##  Tech Stack
- React (Vite)
- Plain CSS
- Deployed on Vercel

##  Folder Structure
```
src/
├── data/team.js
└── components/
    ├── Card/
    ├── Section/
    ├── TeamMember/
    └── SkillBadge/
```

##  Run Locally
```
npm install
npm run dev
```

##  Concepts Practiced
JSX Rules, Components, Props (all types), children prop, Prop Drilling, Vite setup
