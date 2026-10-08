/* ==========================================================================
   RAKESH KOPPULA PORTFOLIO — 2D CHARACTER CONTROLLER
   Character animations, speech bubbles, state machine & reactions
   ========================================================================== */

class CharacterController {
  constructor() {
    this.speechText = document.getElementById('charSpeechText');
    this.bubble = document.getElementById('charBubble');
    this.currentQuoteTimer = null;
    this.energyLevel = 100;

    this.quotes = [
      "I learn by building.",
      "What if I connect this ESP32-C3 to an e-paper screen?",
      "Why is this Android LazyRow skipping frames? Let's profile it.",
      "Training a plant disease classifier... ~80% baseline accuracy.",
      "SimpMusic codebase -> Refactored into DimpL with custom UI.",
      "Explore the workshop sections below.",
      "ESP32-C3 Super Mini + 200x200 display is a great low-power combination.",
      "Currently in 3rd year B.Tech AI & Data Science at VIIT Duvvada.",
      "Coffee makes the neural networks converge faster.",
      "Press Ctrl+K to open the quick navigation command palette."
    ];

    this.init();
  }

  init() {
    this.startRandomQuotes();
  }

  startRandomQuotes() {
    this.currentQuoteTimer = setInterval(() => {
      const q = this.quotes[Math.floor(Math.random() * this.quotes.length)];
      this.say(q);
    }, 9000);
  }

  say(text, duration = 4000) {
    if (!this.speechText || !this.bubble) return;
    this.speechText.innerText = text;
    this.bubble.style.opacity = '1';
    this.bubble.style.transform = 'translateX(-50%) translateY(-4px)';

    setTimeout(() => {
      if (this.bubble) {
        this.bubble.style.transform = 'translateX(-50%) translateY(0)';
      }
    }, duration);
  }

  drinkCoffee() {
    this.energyLevel += 10;
    this.say(`ENERGY +10 (Level: ${this.energyLevel}%). Hyper-building mode activated.`, 4000);
    if (window.soundEngine) window.soundEngine.playCoffeeSip();
  }

  reactBug() {
    if (window.soundEngine) window.soundEngine.playBugSqueak();
    this.say(`Bug captured. +100 Debugging XP.`, 3000);
  }
}

window.characterController = new CharacterController();
