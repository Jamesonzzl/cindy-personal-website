# Cindy’s personal website

This is a one-page, bilingual personal introduction site built with plain HTML, CSS, and JavaScript. It has no packages, build step, external fonts, analytics, or third-party services.

## 1. Preview the website

1. Open the `cindy-personal-site` folder.
2. Double-click `index.html` for a quick preview.
3. For the most reliable preview, open a terminal in this folder and run:

   ```bash
   python3 -m http.server 8000
   ```

4. Visit `http://localhost:8000` in a browser.
5. Stop the server by pressing `Control + C` in the terminal.

## 2. Change Cindy’s introduction

1. Open `js/content.js` in a text editor.
2. Find the `en` section and then the `hero` section.
3. Edit the text inside quotation marks. For example:

   ```js
   goal: "My updated goal goes here."
   ```

4. Keep the commas and quotation marks in place.
5. Update the matching Chinese text too.

## 3. Edit the Chinese translation

1. Open `js/content.js`.
2. Find the `"zh-CN"` section.
3. Change only the text inside quotation marks.
4. Keep the Chinese meaning equivalent to the English copy. Do not add facts that are not in English.

## 4. Add, edit, or remove a project

1. Open `js/projects.js`.
2. Each project is one object inside `window.CINDY_PROJECTS`.
3. Fill in both languages when a fact has been confirmed. Example:

   ```js
   role: {
     en: "Confirmed role goes here",
     "zh-CN": "在这里填写已确认的角色"
   },
   ```

4. Leave an unknown value empty (`""`). The website will show “Pending confirmation.”
5. To add a project, copy one complete project object, paste it after the previous object, and separate the objects with a comma.
6. To remove a project, delete its complete object. Check the commas between the remaining objects.
7. Set `featured` to `true` or `false`. This field is ready for future use; it does not currently change the card style.
8. Add a project button only by entering a complete `https://` or `http://` address in `link`. Empty or invalid links stay hidden.

## 5. Replace the profile photo

1. Choose a photo Cindy has permission to publish.
2. Crop it to a portrait shape if practical.
3. Save it in `assets/images`, for example as `cindy-profile.jpg`.
4. Open `index.html` and find `profile-placeholder.svg`.
5. Replace only the `src` filename with `cindy-profile.jpg`. Keep `data-fallback-src="assets/images/profile-placeholder.svg"` unchanged so a mistyped photo path safely returns to the local placeholder.
6. Replace the nearby `alt` text with a short, accurate description of the photo in English.
7. Open `js/content.js` and update `photoAlt` in English and Chinese.
8. Remove or revise the `photoCaption` placeholder message.

If the replacement path is wrong, the page automatically uses the local profile placeholder instead of showing a broken-image icon. Do not use an AI-generated face as though it were Cindy’s real photograph.

## 6. Add the real résumé

1. Review the résumé and remove any information that should not be public.
2. Save the approved file as `assets/documents/Cindy-Resume.pdf`.
3. Open `js/content.js`.
4. At the bottom, change `available: false` to `available: true`.
5. If the file has another name, change the `file` value too. Example:

   ```js
   file: "assets/documents/Cindy-Portfolio-Resume.pdf",
   available: true
   ```

Until `available` is set to `true`, the button safely shows a “coming soon” message instead of opening a missing file.

## 7. Replace project images

1. Save an approved image in `assets/images`.
2. Open `js/projects.js`.
3. Change the project’s `image` value. Example:

   ```js
   image: "assets/images/mathquest-project.jpg",
   ```

4. If an image path is wrong, the page automatically uses the local placeholder instead of showing a broken-image icon.

## 8. Files you will normally edit

1. Edit `js/content.js` for biography, translations, labels, and résumé settings.
2. Edit `js/projects.js` for project facts, images, and links.
3. Add approved images to `assets/images`.
4. Add the approved résumé to `assets/documents`.
5. Edit `css/styles.css` only if you want to change colors, spacing, or layout.
6. Leave `js/app.js` alone unless you are comfortable changing website behavior.
7. Leave `index.html` mostly alone except when replacing the profile image filename or changing the page structure.

## 9. Review before publishing

1. Confirm the spelling of “Cindy Xu Yun Ling.”
2. Confirm that “Shanghai, China” is appropriate to publish.
3. Confirm every English and Chinese sentence.
4. Replace the profile placeholder with an approved photo or keep the placeholder clearly labeled.
5. Confirm project titles, descriptions, roles, contributions, tools, dates, challenges, lessons, and outcomes. Do not guess missing details.
6. Test every project link and remove links that are private or unfinished.
7. Review the résumé for private information before enabling its download.
8. Check the website in English and Chinese, and in light and dark themes.
9. Check the website on a phone and a computer.

## 10. Permission and privacy checklist

1. Cindy must have permission to publish every image and document.
2. Obtain public-content consent from anyone identifiable in a photo or project artifact, especially children.
3. Do not publish an exact address, school, age, birth date, email, phone number, private account, or other sensitive information without a deliberate decision and appropriate consent.
4. Do not publish private project research, survey responses, or identifiable information about children.
5. Verify that all project facts are accurate and that any organization or project material may be shared publicly.
6. Keep a private backup before changing or replacing files.
