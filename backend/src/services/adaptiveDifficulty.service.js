const adaptiveDifficultyService = {
  suggestNextDifficulty: (currentDifficulty, score) => {
    // Score is out of 5
    if (score >= 4) {
      if (currentDifficulty === 'easy') return 'medium';
      if (currentDifficulty === 'medium') return 'hard';
      return 'hard'; // already hard
    } else if (score <= 2) {
      if (currentDifficulty === 'hard') return 'medium';
      if (currentDifficulty === 'medium') return 'easy';
      return 'easy'; // already easy
    } else {
      return currentDifficulty; // Score is 3, stay the same
    }
  }
};

module.exports = adaptiveDifficultyService;
