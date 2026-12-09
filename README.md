# PassGen

PassGen is a lightweight web app for generating strong, customizable passwords.

## Features

- Custom password length (`6` to `64`)
- Selectable character sets:
  - Uppercase letters (`A-Z`)
  - Lowercase letters (`a-z`)
  - Numbers (`0-9`)
  - Symbols (`!@#$...`)
- Optional URL-safe mode that limits symbols to `-._~`
- Optional letter-then-digits format (e.g. `A1234567`): the first character is a letter (per the uppercase/lowercase settings) and the rest are numbers
- Optional exclusion of similar characters (`0/O`, `1/l/I`)
- One-click regenerate
- One-click copy to clipboard
- Basic password strength indicator
- Automatic language switch:
  - Japanese UI when the browser language is Japanese
  - English UI for all other browser languages

## Security Notes

- Passwords are generated locally in the browser.
- Random values are created with `crypto.getRandomValues`.
- No password data is sent to a server by this app.

## How to Use

You can also use PassGen directly on GitHub Pages:

- https://ytmknd.github.io/PassGen/

1. Open `index.html` in your browser.
2. Set the password length.
3. Choose the character sets you want to include.
4. (Optional) Enable URL-safe mode, the letter-then-digits format, and/or exclusion of similar characters.
5. Click **Generate**.
6. Click **Regenerate** to create a new one quickly.
7. Click **Copy** to copy the result to your clipboard.

## Project Structure

- `index.html` - UI markup
- `style.css` - Styling and responsive layout
- `script.js` - Password generation logic, i18n, and clipboard handling

## Browser Compatibility

This app works in modern browsers that support:

- `crypto.getRandomValues`
- Clipboard API (`navigator.clipboard`)

If Clipboard API is not available, a fallback copy method is used.

## License

This project is licensed under the MIT License.
