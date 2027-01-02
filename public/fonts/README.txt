The site uses Century Gothic for headings and body.

It asks for the installed 'Century Gothic' font first (Windows and macOS),
then Questrial from Google Fonts as a web fallback, then the system
sans-serif. No font files are stored in this folder.

To self-host Century Gothic, add licensed woff2 files here and declare them
with @font-face in src/styles.css before the Questrial fallback.
