// src/data/index.js
export const personalData = {
  name: "Selva Adhityas C",
  email: "selvaadhityas2005@gmail.com",
  phone: "+918438805199",
  linkedin: "https://www.linkedin.com/in/selva-adhityas-511873288/",
  github: "https://github.com/selva1411",
};

export const education = [
  {
    degree: "M.Sc Decision and Computing Sciences",
    institution: "Coimbatore Institute of Technology",
    period: "2023 – present",
    gpa: "7.1",
  },
  {
    degree: "HSC",
    institution: "K.V.M.HIGHER SECONDARY SCHOOL",
    period: "Completed",
    gpa: "86.5%",
  },
];

export const experience = [
  {
    title: "Virtual Experience Program",
    company: "Accenture via Forage",
    period: "JUNE 2025 – JULY 2025",
    description:
      "Completed a virtual experience program with Accenture via Forage, focusing on data visualization and business insights. Practiced real-world tasks such as designing dashboards, analyzing KPIs, and presenting data-driven recommendations.",
  },
];

export const projects = [
  {
    title: "S&P 500 Stock Prediction and Analysis",
    technologies:
      "Python, Pandas, NumPy, Scikit-learn, Seaborn, Matplotlib, Statsmodels, SciPy, yFinance",
    description: [
      "Built a machine learning pipeline to forecast stock prices using regression and time series models (e.g., ARIMA).",
      "Applied PCA and clustering techniques to reduce dimensionality and group similar-performing stocks.",
      "Used non-parametric hypothesis testing (Mann-Whitney U, Wilcoxon) to compare stock performance trends across time periods.",
      "Evaluated models using R², RMSE, and MAE metrics.",
      "Implemented automated pipelines for model training and evaluation.",
    ],
  },
  {
    title: "Ambulance Routing System using Graph Algorithms",
    technologies:
      "Python, NetworkX, Flask, HTML, CSS, JavaScript, Bootstrap, Graph Theory Algorithms",
    description: [
      "Collected and mapped Coimbatore city road data into a weighted graph structure.",
      "Implemented Dijkstra's algorithm to compute the shortest path between emergency points and hospitals.",
      "Visualized routes with color-coded paths using HTML/CSS and embedded map simulations.",
      "Built backend logic using Flask to handle routing requests and return optimal paths in real-time.",
      "Ensured modular code design to allow easy extension into mobile or GPS-integrated applications.",
      "Tested algorithm performance under various network sizes to ensure scalability and low latency.",
      "Improved public emergency response decision-making by reducing arrival time through optimized routing.",
    ],
  },
  {
    title: "Lung Disease Prediction using Logistic Regression",
    technologies:
      "Python, Pandas, NumPy, Scikit-learn, Matplotlib, Seaborn, Streamlit (optional for UI)",
    description: [
      "Collected and preprocessed medical dataset containing patient attributes such as age, smoking history, cough frequency, and shortness of breath.",
      "Applied Logistic Regression to classify whether a patient is at risk of lung disease based on input features.",
      "Performed exploratory data analysis to understand feature distributions and correlations.",
      "Handled missing values, normalized numerical data, and encoded categorical variables.",
      "Evaluated model performance using confusion matrix, accuracy, precision, recall, and ROC-AUC score.",
      "Visualized data and model metrics using bar plots, histograms, and ROC curves.",
      "Built an interactive user interface to input patient details and display prediction results.",
      "Improved model accuracy through feature selection and hyperparameter tuning.",
    ],
  },
];

export const skills = {
  database: ["MySQL", "Oracle"],
  languages: ["Python", "Java", "SQL", "Javascript", "HTML"],
  developerTools: ["VS Code", "Jupyter Notebook"],
  softSkills: [
    "Flexed",
    "Collaborated",
    "Scheduled efficiently",
    "Coordinated tasks",
  ],
};

export const certifications = [
  {
    platform: "Hackerrank",
    skills: ["Python Basics", "SQL Basics", "Problem Solving Basics"],
  },
  {
    platform: "Coursera",
    skills: ["Search Engine Optimization (SEO) with Squarespace"],
  },
  {
    platform: "Great Learning",
    skills: ["Principles of Management"],
  },
];