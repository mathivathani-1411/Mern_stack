// Script to update remaining courses with 10 quiz questions each
const fs = require('fs');

const quizUpdates = {
  "HTML5 & CSS3 Fundamentals": [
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
};

console.log("Quiz questions ready for manual update");
console.log("Run: npm run seed to update database with 10 questions per course");