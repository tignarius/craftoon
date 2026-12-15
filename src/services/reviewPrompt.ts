import { storyLibrary } from './storyLibrary';

// Tells the native side that the user just saved a comic. Native code counts the
// saves and decides whether to ask iOS for a rating prompt, so this never blocks
// saving and never reports an error. The delay lets the save dialog finish closing.
export function noteManualSave(delayMs = 1500) {
  setTimeout(() => {
    try {
      Promise.resolve(storyLibrary?.noteManualSave?.()).catch(() => undefined);
    } catch {
      // A rating prompt is never worth interrupting the user.
    }
  }, delayMs);
}
