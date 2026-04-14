"use client"

import React, { useState, useEffect } from "react"
import { Moon, Sun, Menu, X, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [skillFocus, setSkillFocus] = useState("All")
  const [hoveredSkill, setHoveredSkill] = useState("")
  const [projectFilter, setProjectFilter] = useState("All")
  const [projectView, setProjectView] = useState<"cards" | "timeline">("cards")
  const [hoveredProject, setHoveredProject] = useState("")
  const [expandedProjectTitle, setExpandedProjectTitle] = useState<string | null>(null)
  const [activeMetricGroup, setActiveMetricGroup] = useState<"data" | "ml" | "delivery">("data")

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Apply dark mode class to document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  // Handle scroll to update active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "dashboard", "skills", "projects", "contact"]

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Resume-based project data
  const projects = [
    {
      title: "Victorian Road Crash Injury Severity Prediction (Swinburne University)",
      outcome: "425k+ rows · ROC AUC 0.74 · governed ML + explainability",
      description:
        "Built a reproducible R ML pipeline (caret, xgboost) to predict injury risk using 425k records (ROC AUC 0.74). Engineered 16 temporal/contextual features and used strict accident-level stratified sampling to avoid data leakage. Applied DALEX and SHAP to explain top risk drivers and integrated outputs into an interactive Shiny dashboard. Enforced governance via deterministic seeds, cached splits, and automated metric exports/logging.",
      tags: ["R", "XGBoost", "Feature Engineering", "DALEX/SHAP", "Shiny", "Data Governance"],
      image: "/placeholder.svg?height=200&width=350",
      story: "Shows I can handle full ML governance on large-scale public safety data.",
    },
    {
      title: "Technology Design Project (Swinburne University)",
      outcome: "System design + Flask backend + matching algorithm optimisation",
      description:
        "Developed system architecture and use-case diagrams for a complex carpool application using industry-standard notation (Lucidchart/Figma). Implemented robust Python Flask backend routes and applied OOP practices for scalability and security. Contributed to the matching algorithm design and performed efficiency analysis using Matplotlib/Seaborn to optimize performance.",
      tags: ["System Design", "Flask", "Backend", "OOP", "Algorithms", "Lucidchart/Figma"],
      image: "/placeholder.svg?height=200&width=350",
      story: "Demonstrates system thinking: design, implementation, and performance optimization.",
    },
    {
      title: "Single-Sentence Review Sentiment Classifier (Swinburne University)",
      outcome: "Val F1 0.78 · test acc 0.75 · rigorous error analysis",
      description:
        "Built a supervised sentiment classifier for user reviews using Bag-of-Words with CountVectorizer (552-term vocabulary, English stopwords, uni/bi-grams). Tuned Logistic Regression with 3-fold cross-validation and GridSearchCV (selected L2 regularization C=1 using F1-score). Achieved 0.79 accuracy and 0.78 F1 on validation, with strong unseen test performance (0.75 accuracy). Performed detailed error analysis on false positives/negatives and documented weaknesses around negation handling and domain shifts.",
      tags: ["NLP", "Scikit-learn", "Logistic Regression", "GridSearchCV", "Error Analysis"],
      image: "/placeholder.svg?height=200&width=350",
      story: "Highlights my model tuning discipline and practical validation on unseen data.",
    },
    {
      title: "Technology Inquiry Project (Swinburne University) - Online Quiz Platform",
      outcome: "Flask + MySQL · ETL-style data flow · Scrum leadership",
      description:
        "Engineered an online quiz platform with a Python Flask application and direct MySQL integration, practicing ETL concepts across data flow and storage. Demonstrated Scrum/Agile leadership by coordinating tasks, estimating complexity, and orchestrating final presentations in a team environment.",
      tags: ["Flask", "MySQL", "ETL", "Agile/Scrum", "Application Development"],
      image: "/placeholder.svg?height=200&width=350",
      story: "Proves I can combine backend delivery with team leadership and execution.",
    },
    {
      title: "Predictive Maintenance Pipeline (RUL) - Project Overview",
      outcome: "Airflow 3.0 · Bronze/Silver/Gold · RUL alerts + email automation",
      description:
        "Automated predictive maintenance system for a fleet of autonomous mining pumps. Forecasts Remaining Useful Life (RUL) using the NASA CMAPSS turbofan dataset (reframed as mining pump degradation). Built with Apache Airflow 3.0 orchestrating an end-to-end Bronze/Silver/Gold Parquet workflow: ingest sensor data, engineer rolling averages and lag features (PySpark), train a RandomForest Regressor, flag at-risk units (predicted RUL < 30 cycles), write Gold alerts, and send HTML email alerts via Python (smtplib).",
      tags: ["Airflow 3.0", "PySpark", "RandomForest", "Parquet", "RUL Forecasting", "Alerting"],
      image: "/placeholder.svg?height=200&width=350",
      story: "My strongest MLOps story: data ingestion to automated operational alerts.",
    },
    {
      title: "Stock Price Prediction using LSTM (Swinburne University)",
      outcome: "Sequence modelling · train/eval pipeline · time-series experimentation",
      description:
        "Built a LSTM model to predict stock prices using the LSTM model. The model is trained on the stock price data and the predicted prices are compared to the actual prices to evaluate the model's performance.",
      tags: ["LSTM", "Stock Price Prediction", "Data Preprocessing", "Model Training", "Model Evaluation"],
      image: "/placeholder.svg?height=200&width=350",
      story: "Shows capability in sequence modeling and end-to-end experimentation workflows.",
    },
  ]

  // Resume-based core technical skill categories (used for the progress bars)
  const skills = [
    {
      name: "SQL (Advanced) / Relational Design",
      level: 90,
      focus: "Data Engineering",
      story: "Turns messy raw sources into reliable analytical models.",
    },
    {
      name: "Python (Pandas, Flask) & Reproducible ML",
      level: 85,
      focus: "ML Engineering",
      story: "Builds reproducible ML pipelines from feature prep to deployment logic.",
    },
    {
      name: "R (data.table) & Statistical ML",
      level: 80,
      focus: "ML Engineering",
      story: "Used for high-scale modeling experiments and evaluation workflows.",
    },
    {
      name: "ETL Design, Data Profiling & Governance",
      level: 85,
      focus: "Data Engineering",
      story: "Creates dependable pipelines with quality checks and governance controls.",
    },
    {
      name: "Explainable ML (SHAP / DALEX)",
      level: 78,
      focus: "Analytics",
      story: "Explains model behavior so business teams can trust decisions.",
    },
    {
      name: "Dimensional Modelling (Kimball)",
      level: 75,
      focus: "Data Engineering",
      story: "Structures warehouse layers for scalable BI and reporting.",
    },
    {
      name: "Databases & Warehousing (MySQL/Oracle/MongoDB)",
      level: 75,
      focus: "Data Engineering",
      story: "Works across SQL and NoSQL systems for practical production data flows.",
    },
    {
      name: "Cloud & Tooling (AWS/Azure, Docker, Git)",
      level: 70,
      focus: "Platform",
      story: "Packages and ships data solutions with versioned, reproducible workflows.",
    },
    {
      name: "Visualization & BI (Power BI/Tableau, Matplotlib)",
      level: 75,
      focus: "Analytics",
      story: "Communicates insights clearly to technical and non-technical stakeholders.",
    },
    {
      name: "Agile/Scrum & Technical Documentation",
      level: 70,
      focus: "Delivery",
      story: "Aligns technical execution with business outcomes and collaboration.",
    },
  ]

  const skillFocusOptions = ["All", ...Array.from(new Set(skills.map((skill) => skill.focus)))]
  const visibleSkills = skillFocus === "All" ? skills : skills.filter((skill) => skill.focus === skillFocus)
  const highlightedSkill = visibleSkills.find((skill) => skill.name === hoveredSkill) || visibleSkills[0]

  const projectTagOptions = ["All", ...Array.from(new Set(projects.flatMap((project) => project.tags)))]
  const visibleProjects = projectFilter === "All" ? projects : projects.filter((project) => project.tags.includes(projectFilter))
  const highlightedProject = visibleProjects.find((project) => project.title === hoveredProject) || visibleProjects[0]

  const dashboardMetrics: Record<
    "data" | "ml" | "delivery",
    { label: string; value: string; story: string }[]
  > = {
    data: [
      { label: "Records processed", value: "425k+", story: "Scaled pipelines on crash and sensor datasets." },
      { label: "Pipelines designed", value: "8", story: "From batch ETL to near-real-time predictive maintenance." },
      { label: "Warehouses & DBs", value: "4", story: "MySQL, Oracle, MongoDB, and warehouse-style layers." },
    ],
    ml: [
      { label: "Models shipped", value: "6", story: "Classification, regression, and sequence models (LSTM)." },
      { label: "Best ROC AUC", value: "0.74", story: "Injury severity prediction on Victorian crash data." },
      { label: "Explainability runs", value: "50+", story: "SHAP/DALEX analyses to answer \"why\" for stakeholders." },
    ],
    delivery: [
      { label: "Team projects", value: "5", story: "Worked in cross-functional teams using Agile/Scrum." },
      { label: "Dashboards built", value: "7", story: "From Shiny and BI tools to custom visual summaries." },
      { label: "Countries studied", value: "2", story: "Vietnam and Australia, adding cultural adaptability." },
    ],
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 transition-colors duration-300">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-orange-500/95 text-white backdrop-blur-sm border-b border-orange-400">
        <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
          <a href="#home" className="text-2xl font-bold">
            Dev<span className="text-black">Portfolio</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <ul className="flex space-x-6">
              {["home", "about", "dashboard", "skills", "projects", "contact"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item}`}
                    className={`capitalize hover:text-orange-200 transition-colors ${
                      activeSection === item ? "text-orange-100 font-medium" : ""
                    }`}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
            <Button variant="ghost" size="icon" onClick={toggleDarkMode} aria-label="Toggle dark mode">
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>

          {/* Mobile Navigation Toggle */}
          <div className="flex items-center md:hidden space-x-4">
            <Button variant="ghost" size="icon" onClick={toggleDarkMode} aria-label="Toggle dark mode">
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-orange-400 bg-orange-500/98 text-white shadow-inner">
            <ul className="container mx-auto flex flex-col space-y-1 px-4 py-4">
              {["home", "about", "dashboard", "skills", "projects", "contact"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item}`}
                    className={`block rounded-md px-2 py-2 capitalize transition-colors ${
                      activeSection === item
                        ? "bg-white/15 font-semibold text-white"
                        : "text-white/90 hover:bg-white/10 hover:text-white"
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section id="home" className="scroll-mt-24 min-h-[calc(100vh-4rem)] flex items-center py-16">
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
            <div className="order-2 md:order-1">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight">
                Hi, I'm{" "}
                <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-yellow-200 bg-clip-text text-transparent">
                  Victor Tran
                </span>
              </h1>
              <h2 className="text-xl md:text-2xl font-medium text-slate-300 mb-4">
                Data Engineer · ETL Pipelines · SQL Modelling · ML Workflows
              </h2>
              <p className="text-base md:text-lg mb-8 max-w-xl text-slate-300/90">
                Aspiring Data Engineer and Master of Data Science candidate with hands-on experience building end-to-end
                data and backend systems—designing ETL pipelines, modelling data in SQL, and deploying reproducible ML
                workflows with Python (Flask) and R.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button variant="tech" asChild>
                  <a href="#contact">Contact Me</a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="#projects">View Projects</a>
                </Button>
              </div>
            </div>
            <div className="order-1 md:order-2 flex justify-center md:justify-end md:pr-2">
              <div className="relative h-64 w-64 shrink-0 md:h-80 md:w-80">
                <div
                  className="pointer-events-none absolute -inset-10 rounded-full bg-gradient-to-tr from-orange-500/40 via-amber-400/20 to-cyan-500/25 blur-3xl"
                  aria-hidden
                />
                <div className="relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-amber-200 via-orange-400 to-orange-600 p-[3px] shadow-[0_0_48px_rgba(251,146,60,0.35)]">
                  <div className="h-full w-full overflow-hidden rounded-full bg-slate-950 ring-2 ring-white/15">
                    <img
                      src="/victor-tran.png"
                      alt="Victor Tran professional headshot"
                      className="h-full w-full object-cover object-[50%_18%] scale-[1.07]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="scroll-mt-24 py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">About Me</h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="relative">
                <div
                  className="pointer-events-none absolute -inset-4 rounded-2xl bg-gradient-to-tr from-orange-500/25 via-transparent to-cyan-500/20 blur-2xl"
                  aria-hidden
                />
                <div className="relative overflow-hidden rounded-2xl border border-orange-400/30 bg-slate-950 p-[2px] shadow-lg shadow-orange-500/15 ring-1 ring-white/10">
                  <img
                    src="/victor-tran.png"
                    alt="Victor Tran professional headshot"
                    className="w-full max-h-[420px] rounded-[14px] object-cover object-[50%_15%]"
                  />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-4">Professional Summary</h3>
                <p className="mb-4">
                  Aspiring Data Engineer and Master of Data Science candidate with hands-on experience building end-to-end
                  data and backend systems. Skilled in designing and implementing ETL pipelines, modelling data in SQL, and
                  deploying reproducible ML workflows using Python (Flask), R, and modern data engineering patterns.
                  Comfortable working with large datasets (400k+ rows) and collaborating with cross-functional teams to turn
                  business requirements into reliable, scalable data solutions.
                </p>
                <p className="mb-6">
                  I focus on reproducibility, governance, and explainability—so stakeholders can trust the pipeline outputs
                  from data ingestion through modelling and reporting.
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <h4 className="font-medium mb-1">Education</h4>
                    <div className="rounded-lg border border-slate-700 bg-slate-900/60 p-3">
                      <p className="text-sm font-semibold text-slate-50">
                        Master of Data Science (Data Engineering & Analytics)
                      </p>
                      <p className="text-xs text-slate-300">
                        Swinburne University of Technology · Hawthorn, Australia · Jul 2023 – Dec 2025
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        Focused on building end-to-end data and ML systems: ETL pipelines, cloud-based workflows, and
                        explainable models.
                      </p>
                    </div>
                    <div className="rounded-lg border border-slate-700 bg-slate-900/60 p-3">
                      <p className="text-sm font-semibold text-slate-50">Bachelor of Commercial English</p>
                      <p className="text-xs text-slate-300">
                        Ho Chi Minh City Industry and Trade College · Ho Chi Minh City, Vietnam · Sep 2019 – Mar 2023
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        Strengthened written and verbal communication, enabling clear technical documentation and
                        stakeholder communication.
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Interests</h4>
                      <p className="text-muted-foreground">
                        Designing reliable data pipelines, productionising ML models, and using explainability tools
                        (SHAP/DALEX) to turn complex models into actionable insights.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Experience Snapshot</h4>
                      <p className="text-muted-foreground">
                        Led and contributed to multiple end-to-end data projects, from 400k+ record public safety models
                        to predictive maintenance pipelines and backend systems using Flask, SQL, and Airflow-style
                        orchestration.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dashboard Section */}
        <section
          id="dashboard"
          className="scroll-mt-24 py-16 bg-gradient-to-b from-slate-900/80 via-slate-900/40 to-slate-950 border-y border-slate-800/60"
        >
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
              <div>
                <h2 className="text-3xl font-bold mb-2">Analytics Snapshot</h2>
                <p className="text-slate-300/80 max-w-xl">
                  A quick dashboard view of the kind of data work I do—switch between data, ML, and delivery to see what I
                  focus on most.
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant={activeMetricGroup === "data" ? "tech" : "outline"}
                  onClick={() => setActiveMetricGroup("data")}
                >
                  Data
                </Button>
                <Button
                  size="sm"
                  variant={activeMetricGroup === "ml" ? "tech" : "outline"}
                  onClick={() => setActiveMetricGroup("ml")}
                >
                  ML
                </Button>
                <Button
                  size="sm"
                  variant={activeMetricGroup === "delivery" ? "tech" : "outline"}
                  onClick={() => setActiveMetricGroup("delivery")}
                >
                  Delivery
                </Button>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {dashboardMetrics[activeMetricGroup].map((metric) => (
                <Card key={metric.label} className="overflow-hidden">
                  <CardContent className="pt-6">
                    <p className="text-xs uppercase tracking-wide text-slate-400 mb-1">{metric.label}</p>
                    <p className="text-3xl font-semibold text-white mb-3">{metric.value}</p>
                    <p className="text-xs text-slate-300/90">{metric.story}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-lg font-semibold mb-3">Skills by Focus Area</h3>
                  <p className="text-xs text-slate-400 mb-4">
                    Mock distribution of where I invest my effort today across data engineering, ML, and delivery.
                  </p>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs text-slate-300 mb-1">
                        <span>Data Engineering</span>
                        <span>45%</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div className="h-full w-[45%] bg-gradient-to-r from-orange-500 to-orange-300" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs text-slate-300 mb-1">
                        <span>ML & Analytics</span>
                        <span>35%</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div className="h-full w-[35%] bg-gradient-to-r from-cyan-400 to-sky-300" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs text-slate-300 mb-1">
                        <span>Delivery & Communication</span>
                        <span>20%</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div className="h-full w-[20%] bg-gradient-to-r from-emerald-400 to-lime-300" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-lg font-semibold mb-3">Project Timeline (Mock)</h3>
                  <p className="text-xs text-slate-400 mb-4">
                    Hover over milestones to connect projects to concrete outcomes.
                  </p>
                  <div className="relative pl-3 border-l border-slate-700 space-y-4">
                    <button className="group text-left">
                      <div className="w-2 h-2 rounded-full bg-orange-400 absolute -left-[5px] mt-1.5 group-hover:scale-125 transition-transform" />
                      <p className="text-xs text-slate-400">2024</p>
                      <p className="text-sm font-semibold text-white">
                        Crash Injury Severity · <span className="text-orange-300">ROC AUC 0.74</span>
                      </p>
                      <p className="text-xs text-slate-300">
                        First large-scale ML pipeline with strong governance and explainability.
                      </p>
                    </button>
                    <button className="group text-left">
                      <div className="w-2 h-2 rounded-full bg-cyan-400 absolute -left-[5px] mt-1.5 group-hover:scale-125 transition-transform" />
                      <p className="text-xs text-slate-400">2025</p>
                      <p className="text-sm font-semibold text-white">
                        Predictive Maintenance · <span className="text-cyan-300">RUL Alerts</span>
                      </p>
                      <p className="text-xs text-slate-300">
                        Built an end-to-end Airflow-style pipeline with PySpark and automated email alerts.
                      </p>
                    </button>
                    <button className="group text-left">
                      <div className="w-2 h-2 rounded-full bg-emerald-400 absolute -left-[5px] mt-1.5 group-hover:scale-125 transition-transform" />
                      <p className="text-xs text-slate-400">Future</p>
                      <p className="text-sm font-semibold text-white">
                        Real-time Data Apps · <span className="text-emerald-300">Streaming</span>
                      </p>
                      <p className="text-xs text-slate-300">
                        Aiming to extend these skills into streaming architectures and production ML systems.
                      </p>
                    </button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="scroll-mt-24 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">My Skills</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="mb-6">
                  <h3 className="text-2xl font-semibold mb-3">Skills & Dashboard</h3>
                  <p className="text-sm text-slate-300/80 mb-4">
                    Filter by capability area and hover each bar to see the story behind that skill.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {skillFocusOptions.map((focus) => (
                      <Button
                        key={focus}
                        size="sm"
                        variant={skillFocus === focus ? "tech" : "outline"}
                        onClick={() => setSkillFocus(focus)}
                      >
                        {focus}
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="space-y-6">
                  {visibleSkills.map((skill) => (
                    <div key={skill.name} onMouseEnter={() => setHoveredSkill(skill.name)}>
                      <div className="flex justify-between mb-2">
                        <span className="font-medium">{skill.name}</span>
                        <span>{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-orange-500 via-amber-400 to-cyan-400"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
                {highlightedSkill && (
                  <div className="mt-5 rounded-xl border border-orange-400/30 bg-slate-900/70 p-4">
                    <p className="text-xs uppercase tracking-wide text-orange-300 mb-1">Skill Story</p>
                    <p className="text-sm text-slate-200">
                      <span className="font-semibold">{highlightedSkill.name}:</span> {highlightedSkill.story}
                    </p>
                  </div>
                )}
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-6">What I Do</h3>
                <div className="grid gap-6">
                  <Card>
                    <CardContent className="pt-6">
                      <h4 className="text-xl font-medium mb-2">ETL Pipelines & Governance</h4>
                      <p className="text-muted-foreground">
                        Designing data profiling, pipeline governance, and reproducible splits so results stay trustworthy.
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <h4 className="text-xl font-medium mb-2">Data Modelling in SQL</h4>
                      <p className="text-muted-foreground">
                        Relational design and Kimball dimensional modelling to model and structure data for analytics.
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <h4 className="text-xl font-medium mb-2">Reproducible ML & Explainability</h4>
                      <p className="text-muted-foreground">
                        Building ML workflows with explainable outputs (SHAP/DALEX) and reporting-ready dashboards.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="scroll-mt-24 py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-4 text-center">My Projects</h2>
            <p className="text-center text-slate-300/80 max-w-3xl mx-auto mb-6">
              Explore by technology tag and hover a project to reveal the quick narrative behind its business impact.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
              {projectTagOptions.map((tag) => (
                <Button
                  key={tag}
                  size="sm"
                  variant={projectFilter === tag ? "tech" : "outline"}
                  onClick={() => setProjectFilter(tag)}
                >
                  {tag}
                </Button>
              ))}
            </div>
            <div className="flex items-center justify-center gap-2 mb-8">
              <Button size="sm" variant={projectView === "cards" ? "tech" : "outline"} onClick={() => setProjectView("cards")}>
                Card View
              </Button>
              <Button
                size="sm"
                variant={projectView === "timeline" ? "tech" : "outline"}
                onClick={() => setProjectView("timeline")}
              >
                Timeline View
              </Button>
            </div>
            {highlightedProject && (
              <div className="mb-8 rounded-xl border border-cyan-400/30 bg-slate-900/70 p-5">
                <p className="text-xs uppercase tracking-wide text-cyan-300 mb-2">Project Story Spotlight</p>
                <p className="text-lg font-semibold text-white mb-1">{highlightedProject.title}</p>
                <p className="text-slate-300">{highlightedProject.story}</p>
              </div>
            )}
            {projectView === "cards" ? (
              <div className="grid items-stretch gap-8 md:grid-cols-2 lg:grid-cols-3">
                {visibleProjects.map((project, index) => (
                  <Card key={index} className="flex h-full min-h-0 flex-col overflow-hidden">
                    <div className="flex min-h-0 flex-1 flex-col" onMouseEnter={() => setHoveredProject(project.title)}>
                      <div className="h-48 shrink-0 overflow-hidden">
                        <img
                          src={project.image || "/placeholder.svg"}
                          alt={project.title}
                          className="h-full w-full object-cover transition-transform hover:scale-105"
                        />
                      </div>
                      <CardContent className="flex flex-1 flex-col pt-6">
                        <h3 className="mb-1 text-xl font-semibold leading-snug">{project.title}</h3>
                        <p className="mb-3 text-sm font-medium text-orange-200/95">{project.outcome}</p>
                        <p
                          className={`text-muted-foreground mb-2 text-sm leading-relaxed ${
                            expandedProjectTitle === project.title ? "" : "line-clamp-4"
                          }`}
                        >
                          {project.description}
                        </p>
                        {project.description.length > 220 && (
                          <button
                            type="button"
                            className="mb-3 text-left text-xs font-semibold text-orange-300 underline hover:text-orange-200"
                            onClick={() =>
                              setExpandedProjectTitle(
                                expandedProjectTitle === project.title ? null : project.title,
                              )
                            }
                          >
                            {expandedProjectTitle === project.title ? "Show less" : "Show more"}
                          </button>
                        )}
                        <div className="mt-auto flex flex-col gap-4 pt-2">
                          <div className="flex flex-wrap gap-2">
                            {project.tags.map((tag) => (
                              <Badge key={tag} variant="secondary">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <Button variant="outline" size="sm">
                              Case Study
                            </Button>
                            <Button variant="outline" size="sm">
                              Repository
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {visibleProjects.map((project) => (
                  <button
                    key={project.title}
                    onMouseEnter={() => setHoveredProject(project.title)}
                    className="w-full text-left rounded-xl border border-slate-700 bg-slate-900/70 p-4 hover:border-orange-400 transition-colors"
                  >
                    <p className="text-xs text-cyan-300 mb-1 uppercase tracking-wide">Project Narrative</p>
                    <p className="font-semibold text-white">{project.title}</p>
                    <p className="text-slate-300 text-sm mt-1">{project.story}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="scroll-mt-24 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Get In Touch</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Mail className="h-5 w-5 mr-3 text-primary" />
                    <span>victortran0102@gmail.com</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="h-5 w-5 mr-3 text-primary" />
                    <a
                      href="https://github.com/MINH01-HUB"
                      className="hover:text-primary transition-colors"
                      target="_blank"
                      rel="noreferrer"
                    >
                      github.com/MINH01-HUB
                    </a>
                  </div>
                  <div className="flex items-center">
                    <Mail className="h-5 w-5 mr-3 text-primary" />
                    <a
                      href="https://linkedin.com/in/victortran01022000"
                      className="hover:text-primary transition-colors"
                      target="_blank"
                      rel="noreferrer"
                    >
                      linkedin.com/in/victortran01022000
                    </a>
                  </div>
                </div>
                <div className="mt-8">
                  <h3 className="text-2xl font-semibold mb-6">Follow Me</h3>
                  <div className="flex space-x-4">
                    <Button asChild variant="outline" size="icon">
                      <a
                        href="https://github.com/MINH01-HUB"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub"
                      >
                        <Mail className="h-5 w-5" />
                      </a>
                    </Button>
                    <Button asChild variant="outline" size="icon">
                      <a
                        href="https://linkedin.com/in/victortran01022000"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="LinkedIn"
                      >
                        <Mail className="h-5 w-5" />
                      </a>
                    </Button>
                    <Button asChild variant="outline" size="icon">
                      <a href="mailto:victortran0102@gmail.com" aria-label="Email">
                        <Mail className="h-5 w-5" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-6">Send Me a Message</h3>
                <form className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block mb-2 font-medium">
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        className="w-full px-4 py-2 border rounded-md bg-background"
                        placeholder="Your Name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block mb-2 font-medium">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        className="w-full px-4 py-2 border rounded-md bg-background"
                        placeholder="Your Email"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="subject" className="block mb-2 font-medium">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      className="w-full px-4 py-2 border rounded-md bg-background"
                      placeholder="Subject"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block mb-2 font-medium">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      className="w-full px-4 py-2 border rounded-md bg-background"
                      placeholder="Your Message"
                    ></textarea>
                  </div>
                  <Button type="submit" className="w-full md:w-auto">
                    Send Message
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-orange-400 bg-orange-500/95 text-white">
        <div className="container mx-auto px-4 text-center">
          <p>© {new Date().getFullYear()} Victor Tran. All rights reserved.</p>
          <p className="mt-2 text-white/80">Built with Next.js, Tailwind CSS, and Lucide React</p>
        </div>
      </footer>
    </div>
  )
}
