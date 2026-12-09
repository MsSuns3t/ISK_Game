import { maps } from './levels.js';
import { completeLevel, isLevelComplete } from './progress.js';

const palette = {
  ink: '#29324b',
  purple: '#7256c9',
  green: '#43a77b',
  pale: '#f5f2ff',
  muted: '#8a8fa3'
};

const fruitImages = {
  apple: loadImage('../assets/images/apple.png'),
  banana: loadImage('../assets/images/banana.png'),
  orange: loadImage('../assets/images/orange.png')
};
const personImages = [
  'woman1.png', 'woman2.png', 'woman3.png',
  'guy1.png', 'guy2.png', 'guy3.png'
].map(file => loadImage(`../assets/images/person/${file}`));

export function createGame({ canvas, navigate }) {
  let levelId = null;
  let level = null;
  let questionIndex = 0;
  let answer = '';
  let wrongAttempts = 0;
  let showChoices = false;
  let characterMessage = 'Je kunt het!';
  let questionAnswered = false;
  let complete = false;
  let personImage = null;
  let hitAreas = [];

  function acceptAnswer() {
    questionAnswered = true;
    showChoices = false;
    if (questionIndex === level.questions.length - 1) {
      completeLevel(levelId);
      complete = true;
      characterMessage = 'Goed gedaan! Alle tien vragen zijn af.';
    } else {
      characterMessage = 'Goed gedaan! Tik op Volgende.';
    }
  }

  function checkAnswer() {
    if (complete || questionAnswered || showChoices) return;
    if (!answer) {
      characterMessage = 'Tik eerst op de cijfers.';
      return;
    }
    if (Number(answer) === level.questions[questionIndex].answer) {
      acceptAnswer();
    } else {
      wrongAttempts += 1;
      if (wrongAttempts >= 2) {
        answer = '';
        showChoices = true;
        characterMessage = 'Dat klopt niet. Kies een antwoord.';
      } else {
        characterMessage = 'Dat is niet goed. Probeer nog eens.';
      }
    }
  }

  function chooseAnswer(value) {
    if (!showChoices || questionAnswered || complete) return;
    answer = String(value);
    if (value === level.questions[questionIndex].answer) {
      acceptAnswer();
    } else {
      wrongAttempts += 1;
      characterMessage = 'Dat klopt niet. Kies een ander antwoord.';
    }
  }

  function getAnswerChoices() {
    const correctAnswer = level.questions[questionIndex].answer;
    const choices = [Math.max(0, correctAnswer - 1), correctAnswer + 1, correctAnswer + 2];
    choices.splice(questionIndex % (choices.length + 1), 0, correctAnswer);
    return choices;
  }

  function advanceQuestion() {
    if (complete) {
      navigate('map');
      return;
    }
    if (!questionAnswered) return;
    questionIndex += 1;
    answer = '';
    wrongAttempts = 0;
    showChoices = false;
    questionAnswered = false;
    characterMessage = 'Je kunt het!';
    choosePerson();
  }

  function choosePerson() {
    const choices = personImages.filter(image => image !== personImage);
    personImage = choices[Math.floor(Math.random() * choices.length)];
  }

  function addButton(x, y, width, height, label, action, style = 'key') {
    hitAreas.push({ x, y, width, height, action, label, style });
  }

  return {
    enter(data) {
      levelId = data.levelId;
      if (!Number.isInteger(levelId) || levelId < 1 || levelId > 12) {
        throw new Error(`Unknown level: ${levelId}`);
      }
      const map = maps[Math.floor((levelId - 1) / 4)];
      level = map.levels[(levelId - 1) % 4];
      questionIndex = 0;
      answer = '';
      wrongAttempts = 0;
      showChoices = false;
      questionAnswered = false;
      characterMessage = isLevelComplete(levelId)
        ? 'Je hebt dit level al af. Je mag het opnieuw doen!'
        : 'Je kunt het!';
      complete = false;
      choosePerson();
    },
    render(ctx) {
      hitAreas = [];
      ctx.fillStyle = '#f8f7fc';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const map = maps[Math.floor((levelId - 1) / 4)];
      const localLevel = (levelId - 1) % 4 + 1;
      ctx.fillStyle = palette.ink;
      ctx.textAlign = 'left';
      ctx.font = 'bold 27px sans-serif';
      ctx.fillText(`${map.title}  ·  Level ${localLevel}`, 42, 48);
      ctx.font = '15px sans-serif';
      ctx.fillStyle = palette.muted;
      ctx.fillText(level.title, 44, 74);
      ctx.textAlign = 'right';
      ctx.fillStyle = palette.ink;
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText(`Vraag ${questionIndex + 1} van ${level.questions.length}`, 918, 47);
      drawQuestionProgress(ctx, 748, 59, 170, 8,
        (questionIndex + (questionAnswered ? 1 : 0)) / level.questions.length);
      ctx.textAlign = 'left';
      drawButton(ctx, 42, 90, 112, 42, '← Kaart', 'soft');
      addButton(42, 90, 112, 42, 'Terug', () => navigate('map'), 'soft');

      drawCard(ctx, 42, 150, 195, 335);
      ctx.fillStyle = palette.ink;
      ctx.textAlign = 'left';
      ctx.font = 'bold 19px sans-serif';
      ctx.fillText('Prijzen', 62, 181);
      ctx.font = '14px sans-serif';
      ctx.fillStyle = palette.muted;
      ctx.fillText('Kijk goed naar de lijst.', 62, 204);
      level.prices.forEach((item, index) => {
        const rowY = 241 + index * 54;
        ctx.fillStyle = '#f0edf8';
        roundRect(ctx, 58, rowY - 23, 163, 42, 12);
        ctx.fill();
        ctx.fillStyle = palette.ink;
        ctx.font = '15px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(item[0], 70, rowY + 2);
        ctx.textAlign = 'right';
        ctx.font = 'bold 15px sans-serif';
        ctx.fillText(item[1], 208, rowY + 2);
      });

      drawCard(ctx, 257, 135, 435, 160);
      drawSpeechBubble(ctx, 280, 151, 386, 130);
      const question = level.questions[questionIndex];
      ctx.fillStyle = palette.ink;
      ctx.textAlign = 'left';
      ctx.font = 'bold 15px sans-serif';
      const questionImages = question.images || [];
      const questionTextX = questionImages.length ? 364 : 298;
      const questionTextWidth = questionImages.length ? 278 : 345;
      ctx.fillText('De vraag:', questionTextX, 179);
      ctx.font = '17px sans-serif';
      wrapText(ctx, question.question, questionTextX, 204, questionTextWidth, 20, 3);
      ctx.fillStyle = palette.purple;
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText(`Som: ${level.equations[questionIndex]}`, questionTextX, 272);
      questionImages.slice(0, 2).forEach((imageName, index) => {
        const image = fruitImages[imageName];
        if (image?.complete && image.naturalWidth > 0) {
          const imageWidth = questionImages.length === 1 ? 58 : 38;
          const imageHeight = questionImages.length === 1 ? 58 : 48;
          const imageX = questionImages.length === 1 ? 296 : 293 + index * 34;
          ctx.drawImage(image, imageX, 189, imageWidth, imageHeight);
        }
      });

      drawCard(ctx, 257, 305, 435, 61);
      ctx.fillStyle = palette.muted;
      ctx.font = '14px sans-serif';
      ctx.fillText('Jouw antwoord', 276, 326);
      ctx.fillStyle = palette.ink;
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText(answer || '…', 276, 352);

      if (showChoices) {
        getAnswerChoices().forEach((choice, index) => {
          const x = 306 + (index % 2) * 112;
          const y = 379 + Math.floor(index / 2) * 59;
          drawButton(ctx, x, y, 96, 46, String(choice), 'key');
          addButton(x, y, 96, 46, String(choice), () => chooseAnswer(choice));
        });
      } else {
        const keyLabels = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '←'];
        const keyActions = [
          () => appendDigit('1'), () => appendDigit('2'), () => appendDigit('3'),
          () => appendDigit('4'), () => appendDigit('5'), () => appendDigit('6'),
          () => appendDigit('7'), () => appendDigit('8'), () => appendDigit('9'),
          clearAnswer,
          () => appendDigit('0'),
          deleteDigit
        ];
        keyLabels.forEach((label, index) => {
          const col = index % 3;
          const row = Math.floor(index / 3);
          const x = 306 + col * 72;
          const y = 367 + row * 37;
          drawButton(ctx, x, y, 62, 31, label, label === 'C' || label === '←' ? 'soft' : 'key');
          addButton(x, y, 62, 31, label, keyActions[index], label === 'C' || label === '←' ? 'soft' : 'key');
        });
      }

      const actionLabel = complete ? 'Naar kaart' : questionAnswered ? 'Volgende' : 'Nakijken';
      const actionStyle = complete ? 'done' : 'primary';
      if (!showChoices || complete || questionAnswered) {
        drawButton(ctx, 568, 376, 112, 48, actionLabel, actionStyle);
        addButton(568, 376, 112, 48, actionLabel,
          complete || questionAnswered ? advanceQuestion : checkAnswer, actionStyle);
      }

      drawPerson(ctx, 815, 345, personImage);
      drawCard(ctx, 732, 365, 190, 88);
      ctx.fillStyle = palette.ink;
      ctx.textAlign = 'left';
      ctx.font = '15px sans-serif';
      wrapText(ctx, characterMessage, 750, 394, 154, 22, 3);
    },
    handleClick(x, y) {
      const area = hitAreas.slice().reverse().find(item =>
        x >= item.x && x <= item.x + item.width &&
        y >= item.y && y <= item.y + item.height);
      area?.action();
    },
    exit() {
      levelId = null;
      level = null;
    }
  };

  function appendDigit(digit) {
    if (!questionAnswered && !complete && answer.length < 5) answer += digit;
  }

  function clearAnswer() {
    if (questionAnswered || complete) return;
    answer = '';
  }

  function deleteDigit() {
    if (questionAnswered || complete) return;
    answer = answer.slice(0, -1);
  }
}

function drawCard(ctx, x, y, width, height) {
  ctx.fillStyle = '#ffffff';
  roundRect(ctx, x, y, width, height, 18);
  ctx.fill();
  ctx.strokeStyle = '#ebe8f2';
  ctx.lineWidth = 1;
  ctx.stroke();
}

function drawSpeechBubble(ctx, x, y, width, height) {
  ctx.fillStyle = '#f5f2ff';
  roundRect(ctx, x, y, width, height, 16);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + width - 25, y + height - 2);
  ctx.lineTo(x + width - 4, y + height + 12);
  ctx.lineTo(x + width - 43, y + height - 2);
  ctx.fill();
}

function drawButton(ctx, x, y, width, height, label, style) {
  const fills = { key: '#ffffff', soft: '#e9e4f5', primary: palette.purple, done: palette.green };
  ctx.fillStyle = fills[style];
  roundRect(ctx, x, y, width, height, 11);
  ctx.fill();
  ctx.strokeStyle = style === 'key' ? '#e5e1ef' : fills[style];
  ctx.stroke();
  ctx.fillStyle = style === 'primary' || style === 'done' ? '#ffffff' : palette.ink;
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + width / 2, y + height / 2);
  ctx.textBaseline = 'alphabetic';
}

function drawQuestionProgress(ctx, x, y, width, height, progress) {
  ctx.fillStyle = '#e5e1ef';
  roundRect(ctx, x, y, width, height, 5);
  ctx.fill();
  if (progress > 0) {
    ctx.fillStyle = palette.green;
    roundRect(ctx, x, y, width * progress, height, 5);
    ctx.fill();
  }
}

function loadImage(path) {
  const image = new Image();
  image.onerror = () => console.error(`Afbeelding kon niet worden geladen: ${path}`);
  image.src = new URL(path, import.meta.url).href;
  return image;
}

function drawPerson(ctx, x, y, image) {
  if (image?.complete && image.naturalWidth > 0) {
    ctx.drawImage(image, x - 90, y - 185, 180, 180);
  }
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
  const words = text.split(' ');
  let line = '';
  let lines = 0;
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) {
      ctx.fillText(line, x, y + lines * lineHeight);
      line = word;
      lines += 1;
      if (lines >= maxLines) return;
    } else {
      line = next;
    }
  }
  if (line && lines < maxLines) ctx.fillText(line, x, y + lines * lineHeight);
}

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
}
