# CSS practice

A small game for beginners: write CSS to move the red boxes onto the dashed ones. It has 10 exercises on flexbox and grid, in English and Arabic.

**[Play it live](https://taharfarouk.github.io/css-practice/)**

![One exercise in CSS practice](docs/preview.png)

![The Arabic version](docs/arabic.png)

## How it helps

- Students see the result while they type.
- Any CSS that puts the boxes in the right place is accepted, not only one answer.
- Finished exercises are remembered in the browser.
- There is no account and nothing to install, so it is easy to use in a classroom.

## Add your own exercise

Open `levels.js`, copy one block and change it:

```js
{
  boxes: 3,
  start: 'display: flex;',
  answer: 'display: flex; justify-content: flex-end;',
  en: ['Go to the end', 'Move the boxes to the end of the row.'],
  ar: ['إلى النهاية', 'انقل الصناديق إلى نهاية الصف.']
}
```

The dashed boxes are drawn from `answer`, so you do not need to place them yourself.

## Files

| File | Job |
|---|---|
| `levels.js` | The exercises in both languages |
| `app.js` | Applies the student's CSS and checks the boxes |
| `style.css` | The design |

Built with help from an AI assistant.
