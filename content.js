/*
  content.js: the only file you need to edit for copy changes.
  Both index.html (plain) and terminal.html read from this object,
  so fixing a typo once fixes it everywhere.
*/

window.SITE = {
  name: "Mithun Dhanasuthan",
  role: "Computer Systems Engineering",
  school: "Carleton University",
  location: "Ottawa, ON",
  email: "dmithun2022@gmail.com",
  github: "https://github.com/mithustar39",
  linkedin: "https://www.linkedin.com/in/mithun-dhanasuthan",
  resume: "https://mithustar39.github.io/resume.pdf",
  updated: "2026.12",

  about: [
    "I'm studying Computer Systems Engineering at Carleton University. I've interned twice: at CodeWilling, working on data pipeline reliability and test automation, and at Velavu, building mobile dashboards for connected devices.",
    "I'm most interested in the systems side of software: embedded devices, developer tools, and projects that connect code to hardware. I like work where I can measure whether the thing I built actually got better.",
    "Outside of that I read a lot of manhwa and novels. Top three: Omniscient Reader's Viewpoint, Regressor of the Fallen Family, and Star Stellar Swordsmaster. I also play badminton and soccer."
  ],

  now: "Building MiniVision, an offline PCB inspection prototype, and learning how a computer works from the ground up",

  education: [
    {
      school: "Carleton University",
      degree: "B.Eng. Computer Systems Engineering",
      when: "Expected Apr 2029",
      where: "Ottawa, ON",
      notes: [
        "Relevant coursework: Programming & Data Management, Circuits & Mechatronics, Linear Algebra, Calculus for Engineering"
      ]
    },
    {
      school: "Merivale High School",
      degree: "International Baccalaureate Diploma",
      when: "2022 to 2026",
      where: "Ottawa, ON",
      notes: []
    }
  ],

  work: [
    {
      role: "Software Engineering Intern",
      org: "CodeWilling",
      where: "Remote",
      when: "Jun to Aug 2026",
      points: [
        "Investigated and classified data pipeline failures for financial data syncing from on-premises servers to AWS, reviewing 1,000+ files per cycle by auditing Parquet outputs, cloud sync status, Delta transaction logs, and AWS Athena and Databricks row counts.",
        "Resolved server node-limit errors by tracing stale ServerRequest records in MongoDB and updating machine-spawn failure handling so unsuccessful requests transition to terminated.",
        "Implemented configuration support that lets administrators auto-start web UIs on newly spawned virtual machines via init.json settings.",
        "Built unattended execution and reporting for 50+ Python Selenium UI tests across six product areas by integrating Claude to analyze failure logs and generate email reports.",
        "Worked across QA and dev teams of about ten engineers each, completing tickets, attending standups, sending fixes, and reviewing pull requests."
      ]
    },
    {
      role: "Software Engineer Intern, Mobile",
      org: "Velavu (Brash Inc.)",
      where: "Ottawa, ON",
      when: "Jul to Aug 2025",
      points: [
        "Optimized Gateway mobile dashboard load time by refactoring layout styling from positional to transform properties, reducing layout reflows on render.",
        "Integrated JSON-based device telemetry over REST APIs into mobile dashboard views to display hardware status, battery levels, and firmware versions, and trigger audio alerts.",
        "Built mobile dashboards for monitoring networks, floor maps, and site connectivity by translating Figma designs into production React Native interfaces."
      ]
    }
  ],

  projects: [
    {
      slug: "raven-scheduling",
      name: "Raven Scheduling",
      href: "https://github.com/mithustar39/ravennow",
      stack: "Python \u00b7 FastAPI \u00b7 React \u00b7 Docker \u00b7 Chrome extension",
      blurb: "Brightspace deadlines in a browser side panel, kept current when profs move them. A Chrome and Edge extension reads deadlines from the pages you are already signed in to, and a FastAPI backend normalizes them, stores them, and detects when a due date changes.",
      extra: "Multi-stage Docker build removes the Node runtime dependency, with pytest coverage for parsing, normalization, and change detection."
    },
    {
      slug: "minivision",
      name: "MiniVision",
      href: "https://github.com/mithustar39/minivision",
      stack: "Python \u00b7 OpenCV \u00b7 PyTorch \u00b7 ONNX \u00b7 Raspberry Pi",
      blurb: "Offline PCB defect inspection prototype that finds and localizes visible defects in board images. The pipeline covers dataset preparation, image differencing, localization, and evaluation on a 500 image test split.",
      extra: "Classical computer vision baseline measured, with a 4 fold DeepPCB dataset prepared for model training and edge deployment."
    },
    {
      slug: "iron-ledger",
      name: "Iron Ledger",
      href: "https://github.com/mithustar39/iron-ledger",
      stack: "JavaScript \u00b7 PWA \u00b7 Supabase",
      blurb: "Workout tracker for iPhone Safari and desktop that works offline and syncs when you want it to. Dashboard, live session with a rest timer, saved routines, and weight and TDEE trends.",
      extra: "Local first data model with optional Google sign in and Supabase cloud sync."
    },
    {
      slug: "resume-editor",
      name: "Resume Editor",
      href: "https://github.com/mithustar39/resume-editor-latex",
      stack: "FastAPI \u00b7 SQLAlchemy \u00b7 SQLite \u00b7 LaTeX",
      blurb: "Web app for writing LaTeX resumes without touching LaTeX. A document style form editor and a raw editor both compile to the same professional PDF using Jake's Resume template, with live preview and per user saves.",
      extra: "JWT and bcrypt authentication, resume storage in SQLite, and PDF compilation through pdflatex."
    },
    {
      slug: "impactagent",
      name: "ImpactAgent",
      href: "https://github.com/mithustar39/Semantic-Impact-Agent",
      stack: "Python \u00b7 AST \u00b7 Git",
      blurb: "Static analysis tool that maps Python imports into a file level dependency graph, detects changed files with Git, and reports the ripple effects of a change. The report includes structured prompts for each affected file.",
      extra: "Supports comparing against a base ref such as origin/main and still runs with a warning outside a Git repository."
    },
    {
      slug: "lead-agent",
      name: "Lead Qualification Agent",
      href: "https://github.com/mithustar39/lead-agent",
      stack: "Python \u00b7 Gemini \u00b7 CLI",
      blurb: "Lead qualification prototype that reads leads from JSON or CSV, enriches them, and classifies them as Hot, Warm, or Cold. Offline heuristics always work, while Gemini mode adds richer extraction and falls back automatically when it fails.",
      extra: "Writes a decision card per lead and a batch digest grouped by classification."
    },
    {
      slug: "basketball-analytics",
      name: "Basketball Position Analytics",
      href: "https://github.com/mithustar39/Basketball-Position-Analytics",
      stack: "Python \u00b7 Flask \u00b7 SQLAlchemy \u00b7 pandas \u00b7 NumPy \u00b7 Chart.js",
      blurb: "Flask app that turns NBA player stats into per 36 minute numbers, true shooting percentage, and position averages. Submit your own attributes and it scores the closest professional match, then hands you a training roadmap.",
      extra: "Flask-Login authentication with Werkzeug password hashing, Chart.js comparisons, and a Render deployment with Gunicorn."
    },
    {
      slug: "zeez-sleep-watch",
      name: "ZeeZ (Sleep Watch)",
      href: "https://github.com/mithustar39/Sleep-Tracker-Hack-the-Hill---Mithun-Surya-Henry-Ryan",
      stack: "Arduino \u00b7 Node \u00b7 Express \u00b7 MongoDB \u00b7 React \u00b7 Groq",
      blurb: "Hack the Hill II. An Arduino Nano 33 BLE and a MAX30102 pulse oximeter measure heart rate in real time, and the readings flow through Express and MongoDB into a React dashboard that graphs the night and suggests recovery.",
      extra: ""
    },
    {
      slug: "farmers-market",
      name: "Farmers Market",
      href: "https://github.com/mithustar39/Farmers-Market-App-",
      stack: "React \u00b7 Java \u00b7 Hackathon",
      blurb: "Farmers market web app with a customer facing site for events and products and a business side for schedules, orders, and inventory. I built the React frontend and worked with a team on the product.",
      extra: "Booster Hacks II winner."
    }
  ],

  earlierProjects: [
    {
      slug: "autonomous-mini-car",
      name: "Autonomous Mini Car",
      href: "https://github.com/mithustar39/Autonomous-Mini-car",
      stack: "Arduino \u00b7 C++",
      blurb: "Self driving mini car built during SHAD with an Arduino, an ultrasonic distance sensor, and motor drivers."
    },
    {
      slug: "typeracer",
      name: "TypeRacer",
      href: "https://github.com/mithustar39/TypeRacer",
      stack: "HTML \u00b7 CSS \u00b7 JavaScript",
      blurb: "Typing speed test with random paragraphs, character level feedback, and live words per minute tracking."
    },
    {
      slug: "tasktots",
      name: "TaskTots",
      href: "https://github.com/mithustar39/TaskTots",
      stack: "React Native \u00b7 Expo",
      blurb: "Task tracking app built with React Native and Expo."
    },
    {
      slug: "pantry-tracker",
      name: "Pantry Tracker",
      href: "https://github.com/mithustar39/Pantry-tracker",
      stack: "React Native \u00b7 Expo \u00b7 Firebase",
      blurb: "Mobile pantry inventory app built with React Native, Expo, and Firebase."
    }
  ],

  labs: [
    {
      course: "ECOR 1032: Circuits and Mechatronics",
      school: "Carleton University",
      when: "Fall 2026",
      points: [
        "Instruments and breadboarding: used a multimeter, DC source, function generator, and oscilloscope to measure resistance, voltage, current, and AC signals.",
        "DC circuit analysis: built series, parallel, and series parallel circuits, then validated Thevenin equivalents and maximum power transfer.",
        "Time varying signals: measured RC transients and Bode plots, and compared hardware results with KiCad simulations.",
        "PWM and actuators: controlled LED brightness, a passive buzzer, a DC motor, and a servo from a Raspberry Pi.",
        "Sensors and integrated systems: wired an ultrasonic sensor, stepper motor, LCD, limit switch, and rotary encoder on the robot board.",
        "Closed loop control: simulated op amp and PID circuits in KiCad, then implemented bang bang, dead band, and PD controllers on the robotic platform.",
        "Final project: co-wrote a paper prototype for an autonomous warehouse fulfilment robot covering subsystem design, trade offs, and control logic."
      ]
    }
  ],

  earlier: [
    {
      role: "SHAD",
      org: "University of Waterloo",
      where: "Waterloo, ON",
      when: "Jun to Jul 2024",
      points: [
        "Built an Arduino self driving mini car and worked through workshops on microcontrollers, sensors, and embedded system design."
      ]
    },
    {
      role: "Booster Hacks II",
      org: "Hackathon winner",
      where: "Remote",
      when: "Jul 2024",
      points: [
        "Built the React frontend for Farmers Market, a web app connecting local farmers with customers."
      ]
    },
    {
      role: "Hack Club",
      org: "Merivale High School",
      where: "Ottawa, ON",
      when: "Oct 2023 to Jun 2026",
      points: [
        "Worked with club members on coding challenges and a drone build, and started learning PCB design."
      ]
    },
    {
      role: "Cadet",
      org: "Air Cadets",
      where: "Ottawa, ON",
      when: "Nov 2022 to Jun 2026",
      points: [
        "Taught curriculum and drill to lower levels, and served as saxophone section leader in the band."
      ]
    },
    {
      role: "Summer Student",
      org: "Ottawa Shivan Temple",
      where: "Ottawa, ON",
      when: "May to Aug 2024",
      points: [
        "Updated the temple website for communication and donations, built email templates, and helped with transactions and materials."
      ]
    }
  ],

  awards: [
    "SHAD Catalyst, 2024",
    "Booster Hacks II winner, 2024",
    "Cayley Contest Distinction, 2024",
    "FCC Responsive Web Design certificate"
  ],

  skills: [
    { k: "Languages",  v: ["Python", "JavaScript", "HTML/CSS", "C/C++"] },
    { k: "Frameworks", v: ["FastAPI", "Flask", "React", "React Native", "Selenium", "pandas", "NumPy", "OpenCV", "PyTorch", "ONNX"] },
    { k: "Hardware",   v: ["Arduino", "Raspberry Pi", "Circuit design", "Sensors", "PID control", "KiCad"] },
    { k: "Tools",      v: ["Git", "Docker", "AWS (Athena, EC2)", "Databricks", "MongoDB", "SQLite", "Supabase", "Linux", "Figma", "LaTeX", "REST APIs"] }
  ]
};
