# JavaScript Quiz Form Builder (Google Apps Script)

This project automatically builds a Google Form quiz using data stored in a Google Sheet.

## Features
- Auto-generated Google Form quiz
- Multiple-choice questions with scoring
- Feedback explanations
- Sheet-driven for easy updates

## Sheet Structure
Create a sheet named `Questions` with columns:
Question, Option A, Option B, Option C, Option D, CorrectOption, Explanation

## Usage
1. Open Google Sheets → Extensions → Apps Script.
2. Paste `Code.gs`.
3. Prepare your questions in the sheet.
4. Run `buildJavaScriptQuizFormFromSheet()`.
