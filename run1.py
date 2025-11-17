import random
# Load words from file
with open("words.txt", "r") as file:
    words = file.read().splitlines()

# Word bank with categories
word_bank = {
    "fruits": ["apple", "banana", "cherry", "date"],
}

# Choose a category and word
category = random.choice(list(word_bank.keys()))
word = random.choice(word_bank[category])
print(f"Category: {category}")

# Hangman game logic
guessed = set()
attempts = 6

while attempts > 0:
    display = [letter if letter in guessed else "_" for letter in word]
    print("Word:", " ".join(display))
    guess = input("Guess a letter: ").lower()

    if guess in guessed:
        print("You already guessed that letter.")
        continue

    if guess in word:
        guessed.add(guess)
        print("Correct!")
    else:
        attempts -= 1
        print(f"Wrong! Attempts left: {attempts}")

    if all(letter in guessed for letter in word):
        print(f"Congratulations! You guessed the word: {word}")
        break
else:
    print(f"Game over! The word was: {word}")