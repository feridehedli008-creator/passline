# Passline

Passline tells a student what they need on each final exam. You enter your term points and absences, and it shows the exam score you need to pass, how many class hours you can still miss, and how to split your study time between courses.

It was built for Azerbaijani universities, where 50 points usually come from the term and 50 from the exam. You need 51 in total and at least 17 on the exam. If your university works differently, you can change every number in the page. The default 25% absence limit is an assumption, so check it.

The page works in English and Azerbaijani.

## Run it

Download the files and open `index.html` in a browser. There is nothing to install and no API key.

To run the tests you need Node.js:

```
node test.js
```

## How it works

- `logic.js` has all the maths.
- `app.js` draws the page and handles the forms.
- `style.css` has the design.
- `test.js` checks the maths, including half points and the exact absence limit.

The exam score you need is the pass total minus your term points, rounded up, and never below the exam minimum.

For study time, each course gets a weight: the needed exam score divided by the maximum, then squared. Courses that need a higher score get more hours. This is a simple rule, not a prediction, because the page doesn't know how well you know the subject.

Courses are saved in your browser with `localStorage`. Nothing is sent to a server.

## Credits

- The code, design and texts were written by Claude, an AI assistant by Anthropic, for Farid Ahadli.
- The font is [Commissioner](https://fonts.google.com/specimen/Commissioner), loaded from Google Fonts.

No other libraries or templates are used.

## License

MIT
