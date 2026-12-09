# 汉语教程 1 · Belajar harian

A static study site for Hanyu Jiaocheng (汉语教程) Book 1, 上册. No server and no build step.

## Folder contents
- `index.html`: the whole app
- `data/index.js`: the lesson list and titles
- `data/lesson01.js` … `data/lesson10.js`: the content of each lesson (the format is explained at the top of lesson01.js)

## Add a lesson later
1. Copy `data/lesson10.js` to `data/lesson11.js` and change `n: 10` to `n: 11`.
2. Write the content.
3. In `data/index.js`, add `file:'lesson11.js'` to lesson 11.

## Good to know
- Progress is saved in each student's own browser. Kemajuan → "Salin kode cadangan" moves it to another phone.
- Audio uses the phone's built-in Mandarin voice.
- Stroke animations need an internet connection (they load from cdn.jsdelivr.net).
