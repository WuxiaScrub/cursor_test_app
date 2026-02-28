const books = [
  { name: "Genesis", category: "Pentateuch" },
  { name: "Exodus", category: "Pentateuch" },
  { name: "Leviticus", category: "Pentateuch" },
  { name: "Numbers", category: "Pentateuch" },
  { name: "Deuteronomy", category: "Pentateuch" },

  { name: "Joshua", category: "History" },
  { name: "Judges", category: "History" },
  { name: "Ruth", category: "History" },
  { name: "1 Samuel", category: "History" },
  { name: "2 Samuel", category: "History" },
  { name: "1 Kings", category: "History" },
  { name: "2 Kings", category: "History" },
  { name: "1 Chronicles", category: "History" },
  { name: "2 Chronicles", category: "History" },
  { name: "Ezra", category: "History" },
  { name: "Nehemiah", category: "History" },
  { name: "Esther", category: "History" },

  { name: "Job", category: "Wisdom" },
  { name: "Psalms", category: "Wisdom" },
  { name: "Proverbs", category: "Wisdom" },
  { name: "Ecclesiastes", category: "Wisdom" },
  { name: "Song of Solomon", category: "Wisdom" },

  { name: "Isaiah", category: "Major Prophet" },
  { name: "Jeremiah", category: "Major Prophet" },
  { name: "Lamentations", category: "Major Prophet" },
  { name: "Ezekiel", category: "Major Prophet" },
  { name: "Daniel", category: "Major Prophet" },

  { name: "Hosea", category: "Minor Prophet" },
  { name: "Joel", category: "Minor Prophet" },
  { name: "Amos", category: "Minor Prophet" },
  { name: "Obadiah", category: "Minor Prophet" },
  { name: "Jonah", category: "Minor Prophet" },
  { name: "Micah", category: "Minor Prophet" },
  { name: "Nahum", category: "Minor Prophet" },
  { name: "Habakkuk", category: "Minor Prophet" },
  { name: "Zephaniah", category: "Minor Prophet" },
  { name: "Haggai", category: "Minor Prophet" },
  { name: "Zechariah", category: "Minor Prophet" },
  { name: "Malachi", category: "Minor Prophet" }
];


// Placeholder questions – replace later with your list.
// The index in this array corresponds to the book position (0-based).
const placeholderQuestions = [
"Where is the first prophecy of Jesus found in the Bible? (Name the event/context or chapter & verse)",
"What was the significance of the Passover in Exodus?",
"Jesus perfectly fulfills the roles of ______, _______, and ______ _______.",
"After God sent fiery serpents to punish the Israelites for their complaints and lack of faith, how did He provide a way for those who were bitten to be saved?",
"15 second sword drill",
"God gave victory to the Israelites over which large city after they marched around it for 7 days?",
"What is a recurring theme (or cycle) in the book of Judges?",
"What role does Ruth play in the family line of Jesus?",
"As recorded in 1 Samuel, why did Israel ask for a king?",
"What sins did Saul commit that resulted in God rejecting him as king of Israel?",
"What event in 1 Kings reveals Israel’s need for a faithful and righteous king like Jesus?",
"What does the fall of Israel in 2 Kings teach about the need for a Savior who restores God’s people?",
"How does the genealogy and return from exile in 1 Chronicles point toward Jesus’ royal lineage?",
"Recite 2 Chronicles 7:14",
"What does 'Ezra' mean?",
"What does 'Nehemiah' mean?",
"How many times was God's name mentioned in the book of Esther?",
"In what way is Job similar to Jesus?",
"Recite Psalm 119:11",
"Recite Proverbs 3:7",
"Whose idea was it to build a Temple for God?",
"How did Solomon wander away from God when he got older?",
"Recite Isaiah 25:9",
"God's prophecy (through the prophet Jeremiah) of Israel's return to Jerusalem after a 70 year exile was fulfilled under which king?",
"15 second sword drill",
"What vision did God show the prophet Ezekiel to symbolize the spiritual renewal of Israel?",
"Why were Shadrach, Meshach, and Abednego thrown into the furnace?",
"In order to symbolize Israel's unfaithfulness to God, God told the prophet Hosea to do what?",
"How many generations were there from Abraham to Jesus?",
"For how many years was God silent between the Old and New Testament?",
"How many books in the Old Testament have only 1 chapter?",
"Why was Jonah reluctant to preach God's message to Ninveh?",
"15 second sword drill",
"The angel told Zechariah that John the Baptist would have the spirit of ________.",
"What is this unit's Big Picture Question and Answer?",
"Who were John the Baptist's parents?",
"Recite John 20:31",
"What vision in Zechariah points directly to Jesus as the coming King and Shepherd?",
"God warned the people of which sin through the prophet Malachi?"
];

//const placeholderQuestions = books.map((book, index) => {
//  return `Placeholder question #${index + 1} for ${book.name}. Replace this with your own question later.`;
//});





const hints = [
"Correct: +300 points.\nWrong: -100 points.",
"Correct: +400 points.\nWrong: -100 points.",
"Correct: Roll a die and gain 300 × the result.\nWrong: -300 points.",
"Correct: +300 points.\nWrong: -100 points.",
"Correct: +500 points.\nWrong: -200 points.",
"Correct: +300 points.\nWrong: Go back 1 tile.",
"Correct: +300 points and immunity from the next question's penalty.\nWrong: Go back 3 tiles.",
"Correct: +500 points.\nWrong: -200 points.",
"Correct: Roll a die; if even, gain +300 points; if odd, gain +200 points.\nWrong: Go back X tiles based on what you rolled.",
"Correct: +600 points.\nWrong: -200 points. Roll a die and move back X tiles.",
"Correct: Roll a die and gain 300 × the result.\nWrong: Lose 100 × the result.",
"Correct: +400 points.\nWrong: Opposing team gains +200 points.",
"Correct: +500 points.\nWrong: Opposing team gains +300 points.",
"Correct: Roll a die; on 6 gain +600 points, otherwise gain +300 points.\nWrong: -200 points.",
"Correct: +300 points.\nWrong: -100 points.",
"Correct: +500 points.\nWrong: -200 points.",
"Correct: Roll a die and gain 200 × the result.\nWrong: Lose 100 × the result.",
"Correct: +400 points.\nWrong: -100 points.",
"Correct: +300 points and immunity from the next question's penalty.\nWrong: -100 points.",
"Correct: Roll a die; if 4–6, gain +500 points; if 1–3, gain +300 points.\nWrong: -100 points.",
"Correct: +400 points.\nWrong: Opposing team gains +100 points.",
"Correct: +300 points.\nWrong: -100 points.",
"Correct: Roll a die and gain 300 × the result.\nWrong: Lose 100 × the result.",
"Correct: +500 points.\nWrong: -200 points.",
"Correct: +500 points.\nWrong: Opposing team gains +300 points.",
"Correct: Roll a die; multiply by 200 and gain that many points.\nWrong: Lose 100 × the result.",
"Correct: +400 points.\nWrong: Opposing team gains +200 points.",
"Correct: +300 points.\nWrong: Opposing team gains +100 points.",
"Correct: Roll a die; on 5–6 gain +500 points, otherwise gain +300 points.\nWrong: Lose 200 points.",
"Correct: +300 points.\nWrong: -100 points.",
"Correct: +500 points and move forward 1 tile.\nWrong: Move backwards to the nearest BOOK OF WISDOM that hasn't been triggered yet.",
"Correct: Roll a die and gain 400 × the result.\nWrong: Go back to NINEveh (9th tile).",
"Correct: +600 points.\nWrong: -300 points.",
"Correct: +300 points.\nWrong: Opposing team gains +100 points.",
"Correct: Roll a die; if even, gain +400 points; if odd, gain +300 points.\nWrong: Lose 100 points.",
"Correct: +300 points.\nWrong: -100 points.",
"Correct: +500 points.\nWrong: Opposing team gains +100 points.",
"Correct: Roll a die and gain 300 × the result.\nWrong: Lose 100 × the result.",
"Correct: +400 points.\nWrong: -100 points."
]
;



const categoryClasses = {
  Pentateuch: "tile--pentateuch",
  History: "tile--history",
  Wisdom: "tile--wisdom",
  "Major Prophet": "tile--major-prophet",
  "Minor Prophet": "tile--minor-prophet"
};

const categoryIcons = {
  Pentateuch: "📜",
  History: "🏺",
  Wisdom: "💡",
  "Major Prophet": "📣",
  "Minor Prophet": "✨"
};

function createBoard() {
  const tilesContainer = document.getElementById("board-tiles");
  if (!tilesContainer) return;

  const columnsPerRow = 14;

  // Start tile at the very beginning
  const startTile = document.createElement("button");
  startTile.className = "tile tile--start tile--dir-right";
  startTile.type = "button";
  startTile.style.gridRow = "1";
  startTile.style.gridColumn = "1";
  startTile.setAttribute("aria-label", "Start of the journey. Begin here.");
  startTile.innerHTML = `
    <div class="tile__order">▶</div>
    <div class="tile__label">Start</div>
    <div class="tile__category">Begin</div>
  `;
  tilesContainer.appendChild(startTile);

  books.forEach((book, i) => {
    let row;
    let gridColumn;
    let goingRight;

    const bookNumber = i + 1;

    if (bookNumber <= 13) {
      // First row: Start + 1–13 (left to right)
      row = 1;
      gridColumn = bookNumber + 1; // col 1 is Start
      goingRight = true;
    } else if (bookNumber <= 27) {
      // Second row: 27 ← 14 (right to left)
      const offset = bookNumber - 14; // 0–13
      row = 2;
      gridColumn = columnsPerRow - offset; // 14–1
      goingRight = false;
    } else {
      // Third row: 28–39
      const offset = bookNumber - 28; // 0–11
      row = 3;
      gridColumn = offset + 1;
      goingRight = true;
    }

    const tile = document.createElement("button");
    tile.className = [
      "tile",
      categoryClasses[book.category] || "",
      i === 0 ? "tile--start" : "",
      goingRight ? "tile--dir-right" : "tile--dir-left"
    ]
      .filter(Boolean)
      .join(" ");

    tile.style.gridColumn = String(gridColumn);
    tile.style.gridRow = String(row);

    const isLastBook = i === books.length - 1;
    const isRowEnd =
      (!isLastBook && bookNumber === 13) || // after 13 -> down to 14
      (!isLastBook && bookNumber === 27); // after 27 -> down to 28
    if (isRowEnd) {
      tile.classList.add("tile--row-end");
    }

    tile.setAttribute("type", "button");
    tile.setAttribute("data-index", String(i));
    tile.setAttribute("aria-label", `Book ${i + 1}: ${book.name}. Click to view question.`);

    const categoryLabel =
      book.category === "Minor Prophet"
        ? "Minor<br>Prophet"
        : book.category;

    tile.innerHTML = `
      <div class="tile__order">${i + 1}</div>
      <div class="tile__label">${book.name}</div>
      <div class="tile__category">${categoryLabel}</div>
    `;

    //tile.addEventListener("click", () => openQuestionModal(i));
	tile.addEventListener("click", () => {
	  tile.classList.add("tile--visited");
	  openQuestionModal(i);
	});

    tilesContainer.appendChild(tile);
  });

  // Add Jesus tile at the very end
  const jesusTile = document.createElement("button");
  jesusTile.className = "tile tile--jesus tile--end";
  jesusTile.type = "button";
  jesusTile.setAttribute("data-jesus", "true");
  jesusTile.setAttribute("aria-label", "Jesus – the One all these books point to. Click to view the final reflection.");

  // Place Jesus directly to the right of Malachi on the 3rd row
  jesusTile.style.gridRow = "3";
  jesusTile.style.gridColumn = "13";

  jesusTile.innerHTML = `
    <div class="tile__order">⭐</div>
    <div class="tile__label">Jesus</div>
    <div class="tile__bottom">
      <div class="tile__category">Fulfillment</div>
    </div>
  `;

  jesusTile.addEventListener("click", openJesusModal);
  tilesContainer.appendChild(jesusTile);
}

const modal = document.getElementById("question-modal");
const modalTitle = document.getElementById("modal-book-title");
const modalMeta = document.getElementById("modal-book-order");
const modalQuestion = document.getElementById("modal-question-text");
const modalHint = document.getElementById("modal-hint-text");
let lastFocusedTile = null;
const diceButton = document.getElementById("dice-button");
const diceValue = document.getElementById("dice-value");

function openQuestionModal(index) {
  clickSound.play();
  const book = books[index];
  if (!book || !modal || !modalTitle || !modalMeta || !modalQuestion) return;

  lastFocusedTile = document.querySelector(`.tile[data-index="${index}"]`);

  modalTitle.textContent = book.name;
  modalMeta.textContent = `Book ${index + 1} of 39 · ${book.category}`;
  modalQuestion.textContent = placeholderQuestions[index] ?? "Question placeholder for this book.";
  modalHint.textContent = hints[index] ?? "Hint placeholder for this book.";

  modal.classList.add("modal--open");
  modal.setAttribute("aria-hidden", "false");

  const closeButton = modal.querySelector(".modal__close");
  if (closeButton instanceof HTMLElement) {
    closeButton.focus();
  }
}

function openJesusModal() {
  if (!modal || !modalTitle || !modalMeta || !modalQuestion) return;

  lastFocusedTile = document.querySelector('[data-jesus="true"]');

  modalTitle.textContent = "Jesus";
  modalMeta.textContent = "The Messiah, Son of God";
  modalQuestion.textContent =
    "God spoke through His prophets in the Old Testament, like Isaiah and Malachi, and shared His plan to send Jesus in to the world to save people from sin. When the time had come, God called John to be a witness for Jesus. Anyone who trusts in Jesus will be saved.";
  modalHint.textContent = "You win!"
  modal.classList.add("modal--open");
  modal.setAttribute("aria-hidden", "false");

  const closeButton = modal.querySelector(".modal__close");
  if (closeButton instanceof HTMLElement) {
    closeButton.focus();
  }
}

function closeQuestionModal() {
  if (!modal) return;
  modal.classList.remove("modal--open");
  modal.setAttribute("aria-hidden", "true");

  if (lastFocusedTile instanceof HTMLElement) {
    lastFocusedTile.focus();
  }
}

function setupModalEvents() {
  if (!modal) return;

  modal.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    if (target.hasAttribute("data-modal-close")) {
      closeQuestionModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("modal--open")) {
      closeQuestionModal();
    }
  });
}

function makeDraggable(tokenId) {
  const token = document.getElementById(tokenId);
  let offsetX = 0, offsetY = 0, isDragging = false;

  token.addEventListener('mousedown', (e) => {
    isDragging = true;
    offsetX = e.clientX - token.offsetLeft;
    offsetY = e.clientY - token.offsetTop;
    token.style.cursor = 'grabbing';
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    token.style.left = `${e.clientX - offsetX}px`;
    token.style.top = `${e.clientY - offsetY}px`;
  });

  document.addEventListener('mouseup', () => {
    isDragging = false;
    token.style.cursor = 'grab';
  });
}

makeDraggable('player-red');
makeDraggable('player-green');

const movement_instructions = [
  "Advance 2 tiles.",
  "Advance 3 tiles.",
  "Advance 2 tiles.",
  "Advance 3 tiles.",
  "Move another player back 2 tiles.",
  "Move another player back 2 tiles.",
  "Swap positions with another player OR advance 1 tile.",
  "Roll a die and move forward that many steps.",
  "Roll a die; if even, move forward 4 tiles. Otherwise, move back 1 tile.",
  "Move another player back 3 tiles.",
  "Move another player back 3 tiles.",
  "Move another player back 4 tiles.",
  "Move to the closest book that starts with 'E' OR advance 1 tile.",
  "Move to the closest MAJOR PROPHET book OR advance 1 tile.",
  "Move to the closest book that has fewer than 5 letters OR advance 1 tile.",
  "Move to the closest MINOR PROPHET book OR advance 1 tile.",
  "Spend 500 points to move another player back 8 tiles OR advance 1 tile.",
];

const movementModal = document.getElementById("movement-modal");
const movementModalText = document.getElementById("movement-modal-text");
const movementCardStack = document.getElementById("movement-card-stack");
let lastFocusedMovementElement = null;

function openMovementModal() {
  lastFocusedMovementElement = movementCardStack;
  clickSound.play();
  const randomIndex = Math.floor(Math.random() * movement_instructions.length);
  movementModalText.textContent = movement_instructions[randomIndex];

  movementModal.classList.add("modal--open");
  movementModal.setAttribute("aria-hidden", "false");

  const closeButton = movementModal.querySelector(".modal__close");
  if (closeButton instanceof HTMLElement) {
    closeButton.focus();
  }
}

function closeMovementModal() {
  movementModal.classList.remove("modal--open");
  movementModal.setAttribute("aria-hidden", "true");

  if (lastFocusedMovementElement instanceof HTMLElement) {
    lastFocusedMovementElement.focus();
  }
}

function setupMovementModalEvents() {
  movementModal.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    if (target.hasAttribute("data-movement-close")) {
      closeMovementModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && movementModal.classList.contains("modal--open")) {
      closeMovementModal();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  movementCardStack.addEventListener("click", openMovementModal);
  setupMovementModalEvents();
});


// Preload your three sound files
const diceSounds = [
  new Audio("sounds/dice-1.wav"),
  new Audio("sounds/dice-2.wav"),
  new Audio("sounds/dice-3.wav")
];

const clickSound = new Audio("sounds/click_sound.mp3");

// Optional: ensure they all preload
diceSounds.forEach(s => s.preload = "auto");

function setupDice() {
  if (!diceButton || !diceValue) return;

  diceButton.addEventListener("click", () => {
    // Pick a random sound
    const sound = diceSounds[Math.floor(Math.random() * diceSounds.length)];
    sound.currentTime = 0;
    sound.play();

    const faces = {
      1: "⚀",
      2: "⚁",
      3: "⚂",
      4: "⚃",
      5: "⚄",
      6: "⚅"
    };

    diceButton.disabled = true;
    diceValue.textContent = "...";
    diceButton.setAttribute("aria-label", "Rolling the dice");

    setTimeout(() => {
      const roll = Math.floor(Math.random() * 6) + 1;
      diceValue.textContent = faces[roll] ?? "🎲";
      diceButton.setAttribute("aria-label", `Rolled a ${roll}`);
      diceButton.disabled = false;
    }, 700);
  });
}
const bgMusic = new Audio("sounds/the_pilgrimage.mp3");
bgMusic.loop = true;
bgMusic.volume = 0.6;

document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("music-toggle");
  let isPlaying = false;

  toggleBtn.addEventListener("click", () => {
    if (isPlaying) {
      bgMusic.pause();
      toggleBtn.textContent = "🔊 Play Music";
    } else {
      bgMusic.play();
      toggleBtn.textContent = "⏸️ Pause Music";
    }
    isPlaying = !isPlaying;
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const stack = document.getElementById("movement-card-stack");
  const display = document.getElementById("movement-card-display");
  clickSound.play();
  stack.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * movement_instructions.length);
    const instruction = movement_instructions[randomIndex];
    display.textContent = instruction;
  });
});

document.addEventListener("DOMContentLoaded", () => {
  createBoard();
  setupModalEvents();
  setupDice();
});

