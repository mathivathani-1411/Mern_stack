const mongoose = require("mongoose");
const Course = require("./models/Course");
require("dotenv").config();

const courses12 = [
  {
    title: "React.js Complete Course",
    description: "Learn React.js from basics to advanced concepts with hands-on projects",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop&crop=center",
    videoUrl: "https://www.youtube.com/embed/bMknfKXIFA8",
    lessons: [
      { title: "Introduction to React", videoUrl: "https://www.youtube.com/embed/bMknfKXIFA8", duration: "15 min", topics: ["What is React", "Virtual DOM", "Components", "JSX Syntax"] },
      { title: "React Components", videoUrl: "https://www.youtube.com/embed/Ke90Tje7VS0", duration: "20 min", topics: ["Functional Components", "Class Components", "Props", "State Management"] },
      { title: "React Hooks", videoUrl: "https://www.youtube.com/embed/O6P86uwfdR0", duration: "25 min", topics: ["useState Hook", "useEffect Hook", "Custom Hooks", "Hook Rules"] }
    ],
    quiz: [
      { question: "What is React?", options: ["A JavaScript library", "A database", "A server", "An operating system"], correctAnswer: 0 },
      { question: "What is JSX?", options: ["A database query language", "JavaScript XML", "A CSS framework", "A testing tool"], correctAnswer: 1 },
      { question: "Which hook is used for state management?", options: ["useEffect", "useState", "useContext", "useReducer"], correctAnswer: 1 },
      { question: "What is the Virtual DOM?", options: ["A real DOM", "A JavaScript representation of the DOM", "A CSS framework", "A database"], correctAnswer: 1 },
      { question: "Which method is used to render React components?", options: ["ReactDOM.render()", "React.render()", "render()", "display()"], correctAnswer: 0 },
      { question: "What are props in React?", options: ["Properties passed to components", "State variables", "CSS classes", "HTML attributes"], correctAnswer: 0 },
      { question: "Which hook is used for side effects?", options: ["useState", "useEffect", "useContext", "useMemo"], correctAnswer: 1 },
      { question: "What is a React component?", options: ["A function or class that returns JSX", "A CSS file", "A database table", "An HTML file"], correctAnswer: 0 },
      { question: "How do you handle events in React?", options: ["onclick", "addEventListener", "onClick", "on-click"], correctAnswer: 2 },
      { question: "What is React Router used for?", options: ["State management", "Navigation and routing", "API calls", "Styling"], correctAnswer: 1 }
    ]
  },
  {
    title: "Node.js Backend Development",
    description: "Master backend development with Node.js, Express, and MongoDB",
    image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=250&fit=crop&crop=center",
    videoUrl: "https://www.youtube.com/embed/TlB_eWDSMt4",
    lessons: [
      { title: "Node.js Fundamentals", videoUrl: "https://www.youtube.com/embed/TlB_eWDSMt4", duration: "18 min", topics: ["What is Node.js", "Event Loop", "Modules", "NPM Packages"] },
      { title: "Express.js Framework", videoUrl: "https://www.youtube.com/embed/L72fhGm1tfE", duration: "22 min", topics: ["Express Setup", "Routing", "Middleware", "Error Handling"] },
      { title: "MongoDB Integration", videoUrl: "https://www.youtube.com/embed/ExcRbA7fy_A", duration: "28 min", topics: ["MongoDB Setup", "Mongoose ODM", "CRUD Operations", "Database Design"] }
    ],
    quiz: [
      { question: "What is Node.js?", options: ["A browser", "JavaScript runtime", "A database", "A framework"], correctAnswer: 1 },
      { question: "Which is the most popular Node.js framework?", options: ["Koa", "Express", "Fastify", "Hapi"], correctAnswer: 1 },
      { question: "What is MongoDB?", options: ["SQL database", "NoSQL database", "Cache system", "Web server"], correctAnswer: 1 },
      { question: "What is npm?", options: ["Node Package Manager", "New Programming Method", "Network Protocol Manager", "Node Process Manager"], correctAnswer: 0 },
      { question: "Which method is used to create a server in Node.js?", options: ["http.createServer()", "server.create()", "node.createServer()", "express.server()"], correctAnswer: 0 },
      { question: "What is middleware in Express?", options: ["Database layer", "Functions that execute during request-response cycle", "Frontend components", "CSS frameworks"], correctAnswer: 1 },
      { question: "Which command installs dependencies?", options: ["npm install", "node install", "npm get", "node get"], correctAnswer: 0 },
      { question: "What is package.json?", options: ["A JavaScript file", "Project metadata and dependencies", "A CSS file", "A database file"], correctAnswer: 1 },
      { question: "How do you handle asynchronous operations in Node.js?", options: ["Callbacks, Promises, Async/Await", "Only callbacks", "Only promises", "Synchronous only"], correctAnswer: 0 },
      { question: "What is the event loop in Node.js?", options: ["A database loop", "Mechanism that handles asynchronous operations", "A CSS animation", "A frontend loop"], correctAnswer: 1 }
    ]
  },
  {
    title: "Python Programming Basics",
    description: "Learn Python programming from scratch with practical examples",
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=250&fit=crop&crop=center",
    videoUrl: "https://www.youtube.com/embed/rfscVS0vtbw",
    lessons: [
      { title: "Python Introduction", videoUrl: "https://www.youtube.com/embed/rfscVS0vtbw", duration: "16 min", topics: ["Python Basics", "Variables", "Data Types", "Print Function"] },
      { title: "Control Structures", videoUrl: "https://www.youtube.com/embed/K8L6KVGG-7o", duration: "24 min", topics: ["If Statements", "Loops", "Functions", "Error Handling"] },
      { title: "Data Structures", videoUrl: "https://www.youtube.com/embed/R-HLU9Fl5ug", duration: "30 min", topics: ["Lists", "Dictionaries", "Tuples", "Sets"] }
    ],
    quiz: [
      { question: "Which symbol is used for comments in Python?", options: ["//", "#", "/*", "<!--"], correctAnswer: 1 },
      { question: "What is the correct way to create a list in Python?", options: ["list = {1,2,3}", "list = [1,2,3]", "list = (1,2,3)", "list = <1,2,3>"], correctAnswer: 1 },
      { question: "Which function is used to get user input in Python?", options: ["get()", "input()", "read()", "scan()"], correctAnswer: 1 },
      { question: "What is the correct way to define a function in Python?", options: ["function myFunc():", "def myFunc():", "func myFunc():", "define myFunc():"], correctAnswer: 1 },
      { question: "Which data type is mutable in Python?", options: ["tuple", "string", "list", "int"], correctAnswer: 2 },
      { question: "What is the output of print(type([]))?", options: ["<class 'tuple'>", "<class 'list'>", "<class 'dict'>", "<class 'set'>"], correctAnswer: 1 },
      { question: "How do you create a dictionary in Python?", options: ["dict = []", "dict = {}", "dict = ()", "dict = <>"], correctAnswer: 1 },
      { question: "Which keyword is used for loops in Python?", options: ["loop", "for", "repeat", "iterate"], correctAnswer: 1 },
      { question: "What is Python?", options: ["A snake", "A programming language", "A database", "A web browser"], correctAnswer: 1 },
      { question: "Which operator is used for exponentiation in Python?", options: ["^", "**", "exp", "pow"], correctAnswer: 1 }
    ]
  },
  {
    title: "JavaScript ES6+ Modern Features",
    description: "Master modern JavaScript features and best practices",
    image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=250&fit=crop&crop=center",
    videoUrl: "https://www.youtube.com/embed/NCwa_xi0Uuc",
    lessons: [
      { title: "Arrow Functions & Template Literals", videoUrl: "https://www.youtube.com/embed/NCwa_xi0Uuc", duration: "20 min", topics: ["Arrow Functions", "Template Literals", "Destructuring", "Default Parameters"] },
      { title: "Promises & Async/Await", videoUrl: "https://www.youtube.com/embed/PoRJizFvM7s", duration: "25 min", topics: ["Promises", "Async/Await", "Fetch API", "Error Handling"] },
      { title: "Modules & Classes", videoUrl: "https://www.youtube.com/embed/cRHQNNcYf6s", duration: "22 min", topics: ["ES6 Modules", "Classes", "Inheritance", "Static Methods"] }
    ],
    quiz: [
      { question: "Which syntax is used for arrow functions?", options: ["function() {}", "() => {}", "=> function()", "func() {}"], correctAnswer: 1 },
      { question: "What does async/await help with?", options: ["Loops", "Variables", "Asynchronous code", "CSS styling"], correctAnswer: 2 },
      { question: "How do you export a function in ES6?", options: ["export function", "module.exports", "export default", "Both A and C"], correctAnswer: 3 },
      { question: "What is destructuring in JavaScript?", options: ["Breaking objects", "Extracting values from arrays/objects", "Deleting variables", "Creating functions"], correctAnswer: 1 },
      { question: "Which method creates a new array?", options: ["map()", "forEach()", "filter()", "Both A and C"], correctAnswer: 3 },
      { question: "What is a Promise in JavaScript?", options: ["A loop", "An object representing eventual completion of async operation", "A variable", "A function"], correctAnswer: 1 },
      { question: "Which keyword declares a block-scoped variable?", options: ["var", "let", "const", "Both B and C"], correctAnswer: 3 },
      { question: "What is template literal syntax?", options: ["'string'", "\"string\"", "`string`", "string"], correctAnswer: 2 },
      { question: "Which method adds elements to the end of an array?", options: ["push()", "pop()", "shift()", "unshift()"], correctAnswer: 0 },
      { question: "What does the spread operator (...) do?", options: ["Deletes elements", "Spreads elements of an iterable", "Creates loops", "Defines functions"], correctAnswer: 1 }
    ]
  },
  {
    title: "HTML5 & CSS3 Fundamentals",
    description: "Build beautiful and responsive websites with HTML5 and CSS3",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop&crop=center",
    videoUrl: "https://www.youtube.com/embed/UB1O30fR-EE",
    lessons: [
      { title: "HTML5 Semantic Elements", videoUrl: "https://www.youtube.com/embed/UB1O30fR-EE", duration: "18 min", topics: ["Semantic HTML", "Forms", "Media Elements", "Accessibility"] },
      { title: "CSS3 Flexbox & Grid", videoUrl: "https://www.youtube.com/embed/JJSoEo8JSnc", duration: "30 min", topics: ["Flexbox Layout", "CSS Grid", "Responsive Design", "Media Queries"] },
      { title: "CSS Animations & Transitions", videoUrl: "https://www.youtube.com/embed/zHUpx90NerM", duration: "25 min", topics: ["CSS Transitions", "Keyframe Animations", "Transform Properties", "Performance Tips"] }
    ],
    quiz: [
      { question: "Which HTML5 element is used for navigation?", options: ["<nav>", "<navigation>", "<menu>", "<navbar>"], correctAnswer: 0 },
      { question: "What property is used to create a flexbox container?", options: ["display: flex", "flex: container", "layout: flex", "flexbox: true"], correctAnswer: 0 },
      { question: "Which CSS property is used for animations?", options: ["animate", "animation", "transition", "Both B and C"], correctAnswer: 3 },
      { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlink Text Markup Language"], correctAnswer: 0 },
      { question: "Which CSS property controls text color?", options: ["color", "text-color", "font-color", "text-style"], correctAnswer: 0 },
      { question: "What is the correct HTML for creating a hyperlink?", options: ["<a href=\"url\">text</a>", "<link>text</link>", "<url>text</url>", "<hyperlink>text</hyperlink>"], correctAnswer: 0 },
      { question: "Which CSS property is used for spacing between elements?", options: ["margin", "padding", "spacing", "Both A and B"], correctAnswer: 3 },
      { question: "What is the purpose of the <head> element?", options: ["Display content", "Contain metadata", "Create links", "Add images"], correctAnswer: 1 },
      { question: "Which CSS unit is relative to the font size?", options: ["px", "em", "pt", "cm"], correctAnswer: 1 },
      { question: "What is CSS Grid used for?", options: ["Animations", "Two-dimensional layouts", "Colors", "Fonts"], correctAnswer: 1 }
    ]
  },
  {
    title: "Vue.js Progressive Framework",
    description: "Learn Vue.js for building interactive user interfaces",
    image: "https://images.unsplash.com/photo-1661961112951-f2bfd1f253ce?w=400&h=250&fit=crop&crop=center",
    videoUrl: "https://www.youtube.com/embed/FXpIoQ_rT_c",
    lessons: [
      { title: "Vue.js Basics", videoUrl: "https://www.youtube.com/embed/FXpIoQ_rT_c", duration: "20 min", topics: ["Vue Instance", "Templates", "Directives", "Data Binding"] },
      { title: "Components & Props", videoUrl: "https://www.youtube.com/embed/VuN6ueRpu0M", duration: "25 min", topics: ["Component Creation", "Props", "Events", "Slots"] },
      { title: "Vue Router & Vuex", videoUrl: "https://www.youtube.com/embed/e-E0UB-YDRk", duration: "30 min", topics: ["Routing", "State Management", "Vuex Store", "Navigation Guards"] }
    ],
    quiz: [
      { question: "What is Vue.js?", options: ["A JavaScript framework", "A CSS library", "A database", "A server"], correctAnswer: 0 },
      { question: "Which directive is used for two-way data binding?", options: ["v-bind", "v-model", "v-show", "v-if"], correctAnswer: 1 },
      { question: "What is Vuex used for?", options: ["Routing", "State management", "Styling", "Testing"], correctAnswer: 1 },
      { question: "Which directive is used for conditional rendering?", options: ["v-if", "v-show", "v-for", "Both A and B"], correctAnswer: 3 },
      { question: "What is a Vue component?", options: ["A reusable Vue instance", "A CSS class", "A JavaScript function", "An HTML element"], correctAnswer: 0 },
      { question: "Which lifecycle hook runs after component is mounted?", options: ["created", "mounted", "updated", "destroyed"], correctAnswer: 1 },
      { question: "What is Vue Router?", options: ["State management", "Official router for Vue.js", "CSS framework", "Testing library"], correctAnswer: 1 },
      { question: "Which directive is used for list rendering?", options: ["v-for", "v-list", "v-repeat", "v-each"], correctAnswer: 0 },
      { question: "What is a computed property?", options: ["A variable", "A cached property based on dependencies", "A method", "A component"], correctAnswer: 1 },
      { question: "Which file extension is used for Vue single-file components?", options: [".js", ".vue", ".html", ".css"], correctAnswer: 1 }
    ]
  },
  {
    title: "Angular Complete Guide",
    description: "Master Angular framework for enterprise applications",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop&crop=center",
    videoUrl: "https://www.youtube.com/embed/k5E2AVpwsko",
    lessons: [
      { title: "Angular Architecture", videoUrl: "https://www.youtube.com/embed/k5E2AVpwsko", duration: "25 min", topics: ["Components", "Services", "Modules", "Dependency Injection"] },
      { title: "Forms & Routing", videoUrl: "https://www.youtube.com/embed/Fdf5aTYRW0E", duration: "30 min", topics: ["Template Forms", "Reactive Forms", "Router", "Guards"] },
      { title: "HTTP & Observables", videoUrl: "https://www.youtube.com/embed/OIR1ISvSPhs", duration: "28 min", topics: ["HTTP Client", "Observables", "RxJS", "Error Handling"] }
    ],
    quiz: [
      { question: "What is Angular?", options: ["A library", "A framework", "A database", "A server"], correctAnswer: 1 },
      { question: "Which decorator is used for components?", options: ["@Component", "@Injectable", "@NgModule", "@Directive"], correctAnswer: 0 },
      { question: "What is RxJS used for?", options: ["Styling", "Reactive programming", "Testing", "Routing"], correctAnswer: 1 }
    ]
  },
  {
    title: "MongoDB Database Mastery",
    description: "Learn NoSQL database design and operations with MongoDB",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=250&fit=crop&crop=center",
    videoUrl: "https://www.youtube.com/embed/ExcRbA7fy_A",
    lessons: [
      { title: "MongoDB Fundamentals", videoUrl: "https://www.youtube.com/embed/ExcRbA7fy_A", duration: "22 min", topics: ["NoSQL Concepts", "Collections", "Documents", "BSON Format"] },
      { title: "CRUD Operations", videoUrl: "https://www.youtube.com/embed/ofme2o29ngU", duration: "25 min", topics: ["Insert", "Find", "Update", "Delete", "Aggregation"] },
      { title: "Indexing & Performance", videoUrl: "https://www.youtube.com/embed/BGTfPkmKjlw", duration: "30 min", topics: ["Indexes", "Query Optimization", "Performance", "Sharding"] }
    ],
    quiz: [
      { question: "What type of database is MongoDB?", options: ["SQL", "NoSQL", "Graph", "Key-value"], correctAnswer: 1 },
      { question: "What is a collection in MongoDB?", options: ["A table", "A row", "A group of documents", "An index"], correctAnswer: 2 },
      { question: "Which method is used to find documents?", options: ["find()", "search()", "get()", "select()"], correctAnswer: 0 }
    ]
  },
  {
    title: "Git & GitHub Version Control",
    description: "Master version control with Git and collaborate using GitHub",
    image: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=400&h=250&fit=crop&crop=center",
    videoUrl: "https://www.youtube.com/embed/RGOj5yH7evk",
    lessons: [
      { title: "Git Basics", videoUrl: "https://www.youtube.com/embed/RGOj5yH7evk", duration: "20 min", topics: ["Git Init", "Add & Commit", "Branches", "Merge"] },
      { title: "GitHub Collaboration", videoUrl: "https://www.youtube.com/embed/nhNq2kIvi9s", duration: "25 min", topics: ["Remote Repositories", "Push & Pull", "Pull Requests", "Issues"] },
      { title: "Advanced Git", videoUrl: "https://www.youtube.com/embed/Uszj_k0DGsg", duration: "30 min", topics: ["Rebase", "Cherry Pick", "Stash", "Git Flow"] }
    ],
    quiz: [
      { question: "What command initializes a Git repository?", options: ["git start", "git init", "git create", "git new"], correctAnswer: 1 },
      { question: "What is a pull request?", options: ["Downloading code", "A merge request", "Uploading code", "Deleting code"], correctAnswer: 1 },
      { question: "Which command shows commit history?", options: ["git history", "git log", "git show", "git list"], correctAnswer: 1 }
    ]
  },
  {
    title: "Docker Containerization",
    description: "Learn containerization with Docker for modern application deployment",
    image: "https://images.unsplash.com/photo-1605745341112-85968b19335b?w=400&h=250&fit=crop&crop=center",
    videoUrl: "https://www.youtube.com/embed/fqMOX6JJhGo",
    lessons: [
      { title: "Docker Fundamentals", videoUrl: "https://www.youtube.com/embed/fqMOX6JJhGo", duration: "25 min", topics: ["Containers vs VMs", "Docker Images", "Dockerfile", "Basic Commands"] },
      { title: "Docker Compose", videoUrl: "https://www.youtube.com/embed/HG6yIjZapSA", duration: "30 min", topics: ["Multi-container Apps", "Docker Compose", "Volumes", "Networks"] },
      { title: "Production Deployment", videoUrl: "https://www.youtube.com/embed/3c-iBn73dDE", duration: "35 min", topics: ["Docker Hub", "Registry", "Orchestration", "Best Practices"] }
    ],
    quiz: [
      { question: "What is Docker?", options: ["A programming language", "A containerization platform", "A database", "A web server"], correctAnswer: 1 },
      { question: "What file defines a Docker image?", options: ["Dockerfile", "docker.json", "image.txt", "container.yml"], correctAnswer: 0 },
      { question: "What is Docker Compose used for?", options: ["Single containers", "Multi-container applications", "Image building", "Registry management"], correctAnswer: 1 }
    ]
  },
  {
    title: "AWS Cloud Computing",
    description: "Learn Amazon Web Services for cloud infrastructure and deployment",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=250&fit=crop&crop=center",
    videoUrl: "https://www.youtube.com/embed/ulprqHHWlng",
    lessons: [
      { title: "AWS Fundamentals", videoUrl: "https://www.youtube.com/embed/ulprqHHWlng", duration: "30 min", topics: ["Cloud Computing", "AWS Services", "EC2", "S3", "IAM"] },
      { title: "Web Application Deployment", videoUrl: "https://www.youtube.com/embed/7m_q1ldzw0U", duration: "35 min", topics: ["Elastic Beanstalk", "Load Balancers", "Auto Scaling", "RDS"] },
      { title: "Serverless & Lambda", videoUrl: "https://www.youtube.com/embed/eOBq__h4OJ4", duration: "28 min", topics: ["Lambda Functions", "API Gateway", "DynamoDB", "CloudWatch"] }
    ],
    quiz: [
      { question: "What does EC2 stand for?", options: ["Elastic Compute Cloud", "Easy Cloud Computing", "Enterprise Cloud Center", "Elastic Container Cloud"], correctAnswer: 0 },
      { question: "What is S3 used for?", options: ["Computing", "Storage", "Networking", "Database"], correctAnswer: 1 },
      { question: "What is AWS Lambda?", options: ["A database", "A storage service", "A serverless compute service", "A monitoring tool"], correctAnswer: 2 }
    ]
  },
  {
    title: "Machine Learning with Python",
    description: "Introduction to machine learning algorithms and implementation",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=250&fit=crop&crop=center",
    videoUrl: "https://www.youtube.com/embed/7eh4d6sabA0",
    lessons: [
      { title: "ML Fundamentals", videoUrl: "https://www.youtube.com/embed/7eh4d6sabA0", duration: "25 min", topics: ["What is ML", "Types of Learning", "Data Preprocessing", "Libraries"] },
      { title: "Supervised Learning", videoUrl: "https://www.youtube.com/embed/45ryDIPHdGg", duration: "30 min", topics: ["Linear Regression", "Classification", "Decision Trees", "Model Evaluation"] },
      { title: "Neural Networks", videoUrl: "https://www.youtube.com/embed/aircAruvnKk", duration: "35 min", topics: ["Perceptron", "Deep Learning", "TensorFlow", "Keras"] }
    ],
    quiz: [
      { question: "What is supervised learning?", options: ["Learning without labels", "Learning with labeled data", "Unsupervised learning", "Reinforcement learning"], correctAnswer: 1 },
      { question: "Which library is popular for ML in Python?", options: ["jQuery", "scikit-learn", "Bootstrap", "Express"], correctAnswer: 1 },
      { question: "What is a neural network?", options: ["A database", "A web framework", "A computing system inspired by biological neural networks", "A cloud service"], correctAnswer: 2 }
    ]
  }
];

async function seed12Courses() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    await Course.deleteMany({});
    console.log("Cleared existing courses");

    await Course.insertMany(courses12);
    console.log(`✅ ${courses12.length} courses added successfully!`);

    process.exit(0);
  } catch (error) {
    console.error("Error seeding courses:", error);
    process.exit(1);
  }
}

seed12Courses();