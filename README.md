# Word Hunt

This is a small word game. A secret 5 letter word is hidden. You have 6 tries to find it.
How to play

1. Type a 5 letter word. You can use the keys on the screen or your own keyboard.
2. Press Enter.
3. The letters change colour:
Teal means the letter is right and in the right place.
Orange means the letter is in the word but in the wrong place.
Grey means the letter is not in the word.
5. Use the colours to guess again. The keys at the bottom also change colour, so you can see what you already tried.
6. If you find the word in 6 tries, you win. Press "New word" to play again.
How the game works
The game picks one random word from a list in the code.
When you press Enter, it checks your word two times. First it looks for letters in the right place. Then it looks for letters that are in the word but in the wrong place. I do the right places first because of repeated letters. For example, APPLE has two P's, and if I check in the wrong order, the colours come out wrong.
The keyboard colours only go up. A key can change from grey to orange to teal, but it never goes back.
Why I made it one file
Everything is in one index.html file (HTML, CSS and JavaScript together). There is nothing to install. You just open the file in a browser. It is also easy to share.
Problems
There are only 30 words, so they repeat.
It does not check if your word is a real word. Any 5 letters work.
Made with
HTML, CSS and JavaScript. I made this with help from Claude, an AI tool, and I read the code to understand how it works.
Next
I want to add more words and a check for real words.
