This is a detailed PRD and Design document along with dev rules I want followed. Font to be used for right now, Baskerville. 

Also adding references of what Firebase and Lovable had worked on previously. Please see them only as references and make the UI as simple, efficient and clean as possible.Here is the original image:

[Image of Screeny app]

and here are the different crops of this image to help you see better, use these only as hints:

[Cropped images of Screeny app]

Product Requirements & Design Document (PRD + DD)
Project Name: Screeny
Platform: Mobile-first (iOS + Android)
Backend: Firebase (Authentication, Firestore, Storage, Functions)
Repo Management: GitHub

1. 🎯 Goal
Screeny is a lightweight, minimal app that organizes user screenshots into smart, searchable lists using OCR (Optical Character Recognition) and NLP (Natural Language Processing). It reduces screenshot clutter and turns images into actionable text lists.

2. 🔑 Core Features
📂 Categories
Users can add, edit, delete categories.
Categories are displayed in a list view (minimal UI).
Users can add emojis to categories for personalization.
Clicking a category → opens its list of OCR/NLP-extracted items.
📸 Screenshot Uploads
Global Upload button on homepage (all categories view).
Per-category Upload option (inside category).
Upload flow:
User selects screenshot.
App runs OCR + NLP to extract text.
Extracted list items are saved under the category.
📋 List Management
Inside each category → screenshots are converted into text list items.
Users can:
Edit text items (fix OCR errors or adjust wording).
Hide, view, or delete screenshots.
Delete list items.
Duplicate screenshot detection:
Toast popup → “This screenshot already exists in your library.”
✅ To-Do Mode
Each category list has a toggle inside 3-dot menu → “Enable checkmarks”.
When enabled → list items become a to-do list, with check/uncheck.

3. 🎨 Design System
UI Principles
Minimal, sleek, distraction-free.
Black/dark-grey background for lists (like first reference image).
Typography: Bold titles + light body text.
Smooth animations for list updates, uploads, and toasts.
Color Palette (from inspiration)
Primary Grey: #495867
Blue Shade: #577399
Light Blue: #BDD5EA
Off White: #F7F7FF
Accent (Orange-Red): #FE5F55
Components
Category List: Title + emoji + number of items.
Upload Button: Rounded, minimal + accent color (#FE5F55).
Toast Notifications: Slide-in bottom, grey background + white text.
List Items: Text row, optional checkmark, long-press = edit/delete.
3-Dot Menu: Options → Enable checkmarks, Hide screenshot, Delete.

4. 🏗 Tech Stack (Firebase)
Authentication: Firebase Auth (Google login, Email/Password).
Database: Firestore → Categories, Screenshots, List Items.
Storage: Firebase Storage → raw screenshot files.
Functions:
OCR + NLP (Google Cloud Vision API + Cloud Functions).
Duplicate detection (hashing screenshot files).
Hosting (optional): Firebase Hosting for web preview.

5. 🔄 Developer Workflow (Git + Best Practices)
Think first → plan changes inside tasks/todo.md.
Check in plan before coding (if working with team).
Keep code changes simple → small commits, modular updates.
Security always production-ready:
No secrets in frontend.
.env files gitignored.
Commit & Push Rules:
git add .
git commit -m "feat: <short description>"
git push
Review section in todo.md: Summarize what was changed.
Always run a lint/format + security check before pushing.
6. 🗂 Data Model
Firestore Collections
Users
uid
email
settings
Categories
id
title
emoji
created_at
Screenshots
id
category_id
url (Firebase Storage)
hash (for duplicate detection)
created_at
ListItems
id
screenshot_id
text (from OCR+NLP)
checked (boolean, if in to-do mode)

7. 📱 User Flow
Homepage (All Categories)
See list of categories (+ emoji).
Global Upload button.
Option: Add/Edit/Delete category.
Inside Category
See extracted list items (text form).
Upload screenshot → OCR/NLP → auto-append list item(s).
Tap list item → Edit/Delete.
3-dot menu → Enable checkmarks / Hide screenshot / Delete.
If duplicate → Toast popup.

8. 🚀 Future Enhancements
Tagging system (hashtags auto-detected from OCR).
Smart sorting (AI categorizes screenshots automatically).
Multi-device sync with Firestore.
Export list as PDF/Markdown.
