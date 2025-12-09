/**
 * Builds a Google Form quiz from the "Questions" sheet.
 */
function buildJavaScriptQuizFormFromSheet() {
  const SHEET_NAME = 'Questions';
  const formTitle = 'JavaScript 100-Question Quiz';

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) throw new Error('Sheet named "' + SHEET_NAME + '" not found.');

  const lastRow = sheet.getLastRow();
  if (lastRow < 2) throw new Error('No question data found.');

  const values = sheet.getRange(2, 1, lastRow - 1, 7).getValues();

  const form = FormApp.create(formTitle)
    .setDescription('JavaScript multiple-choice quiz generated from a Google Sheet.')
    .setIsQuiz(true);

  values.forEach(function (row, index) {
    const [questionText, optionA, optionB, optionC, optionD, correctLetterRaw, explanation] = row;
    if (!questionText) return;

    const correctLetter = String(correctLetterRaw || '').trim().toUpperCase();
    const letters = ['A', 'B', 'C', 'D'];
    const correctIndex = letters.indexOf(correctLetter);
    if (correctIndex === -1) return;

    const item = form.addMultipleChoiceItem();
    item.setTitle((index + 1) + '. ' + questionText).setPoints(1);

    const optionTexts = [optionA, optionB, optionC, optionD];
    const choices = optionTexts.map((text, i) => item.createChoice(text, i === correctIndex));
    item.setChoices(choices);

    if (explanation) {
      const fbCorrect = FormApp.createFeedback().setText('Correct: ' + explanation).build();
      const fbIncorrect = FormApp.createFeedback().setText('Review: ' + explanation).build();
      item.setFeedbackForCorrect(fbCorrect);
      item.setFeedbackForIncorrect(fbIncorrect);
    }
  });

  Logger.log('Edit URL: ' + form.getEditUrl());
  Logger.log('Live URL: ' + form.getPublishedUrl());
}
