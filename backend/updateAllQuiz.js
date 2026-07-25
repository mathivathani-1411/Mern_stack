const mongoose = require("mongoose");
const Course = require("./models/Course");
require("dotenv").config();

const quizUpdates = {
  "Angular Complete Guide": [
    { question: "What is Angular?", options: ["A library", "A framework", "A database", "A server"], correctAnswer: 1 },
    { question: "Which decorator is used for components?", options: ["@Component", "@Injectable", "@NgModule", "@Directive"], correctAnswer: 0 },
    { question: "What is RxJS used for?", options: ["Styling", "Reactive programming", "Testing", "Routing"], correctAnswer: 1 },
    { question: "What is dependency injection?", options: ["A design pattern", "A component", "A service", "A module"], correctAnswer: 0 },
    { question: "Which CLI command creates a new component?", options: ["ng new", "ng generate component", "ng create", "ng add"], correctAnswer: 1 },
    { question: "What is Angular Material?", options: ["A testing framework", "UI component library", "State management", "Routing library"], correctAnswer: 1 },
    { question: "Which lifecycle hook runs after component initialization?", options: ["ngOnInit", "ngAfterInit", "ngOnCreate", "ngStart"], correctAnswer: 0 },
    { question: "What is a service in Angular?", options: ["A component", "A reusable business logic class", "A template", "A module"], correctAnswer: 1 },
    { question: "Which directive is used for two-way data binding?", options: ["[(ngModel)]", "[ngModel]", "(ngModel)", "ngModel"], correctAnswer: 0 },
    { question: "What is Angular Router used for?", options: ["HTTP requests", "Navigation between views", "State management", "Form validation"], correctAnswer: 1 }
  ],
  "MongoDB Database Mastery": [
    { question: "What type of database is MongoDB?", options: ["SQL", "NoSQL", "Graph", "Key-value"], correctAnswer: 1 },
    { question: "What is a collection in MongoDB?", options: ["A table", "A row", "A group of documents", "An index"], correctAnswer: 2 },
    { question: "Which method is used to find documents?", options: ["find()", "search()", "get()", "select()"], correctAnswer: 0 },
    { question: "What is BSON?", options: ["Binary JSON", "Basic JSON", "Better JSON", "Big JSON"], correctAnswer: 0 },
    { question: "Which method inserts a document?", options: ["insert()", "insertOne()", "add()", "create()"], correctAnswer: 1 },
    { question: "What is an index in MongoDB?", options: ["A document", "A collection", "A data structure for fast queries", "A database"], correctAnswer: 2 },
    { question: "Which method updates documents?", options: ["update()", "updateOne()", "modify()", "change()"], correctAnswer: 1 },
    { question: "What is aggregation in MongoDB?", options: ["Data processing pipeline", "Index creation", "Document insertion", "Collection creation"], correctAnswer: 0 },
    { question: "Which method removes documents?", options: ["remove()", "deleteOne()", "drop()", "clear()"], correctAnswer: 1 },
    { question: "What is sharding?", options: ["Data backup", "Horizontal scaling", "Vertical scaling", "Data compression"], correctAnswer: 1 }
  ],
  "Git & GitHub Version Control": [
    { question: "What command initializes a Git repository?", options: ["git start", "git init", "git create", "git new"], correctAnswer: 1 },
    { question: "What is a pull request?", options: ["Downloading code", "A merge request", "Uploading code", "Deleting code"], correctAnswer: 1 },
    { question: "Which command shows commit history?", options: ["git history", "git log", "git show", "git list"], correctAnswer: 1 },
    { question: "What does git add do?", options: ["Commits changes", "Stages changes", "Pushes changes", "Pulls changes"], correctAnswer: 1 },
    { question: "Which command creates a new branch?", options: ["git branch", "git checkout -b", "git new-branch", "Both A and B"], correctAnswer: 3 },
    { question: "What is a merge conflict?", options: ["A Git error", "When changes conflict during merge", "A branch issue", "A commit problem"], correctAnswer: 1 },
    { question: "Which command switches branches?", options: ["git switch", "git checkout", "git change", "Both A and B"], correctAnswer: 3 },
    { question: "What does git push do?", options: ["Downloads changes", "Uploads changes to remote", "Creates a branch", "Deletes a branch"], correctAnswer: 1 },
    { question: "What is a fork in GitHub?", options: ["A branch", "A copy of a repository", "A merge", "A commit"], correctAnswer: 1 },
    { question: "Which command undoes the last commit?", options: ["git undo", "git reset", "git revert", "Both B and C"], correctAnswer: 3 }
  ]
};

async function updateQuizzes() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    for (const [title, quiz] of Object.entries(quizUpdates)) {
      await Course.updateOne({ title }, { $set: { quiz } });
      console.log(`Updated quiz for: ${title}`);
    }

    console.log("✅ All quizzes updated!");
    process.exit(0);
  } catch (error) {
    console.error("Error updating quizzes:", error);
    process.exit(1);
  }
}

updateQuizzes();