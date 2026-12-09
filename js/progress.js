const STORAGE_KEY = 'rekenreis-voltooide-levels';

export function getCompletedLevels() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved) ? saved.filter(id => Number.isInteger(id) && id > 0) : [];
  } catch (error) {
    console.error('Voortgang kon niet worden gelezen.', error);
    return [];
  }
}

export function isLevelComplete(levelId) {
  return getCompletedLevels().includes(levelId);
}

export function completeLevel(levelId) {
  const completed = getCompletedLevels();
  if (!completed.includes(levelId)) {
    completed.push(levelId);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
    } catch (error) {
      console.error('Voortgang kon niet worden opgeslagen.', error);
      throw error;
    }
  }
}
