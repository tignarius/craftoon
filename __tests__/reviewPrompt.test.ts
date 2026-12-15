jest.mock('../src/services/storyLibrary', () => ({ storyLibrary: { noteManualSave: jest.fn() } }));

import { storyLibrary } from '../src/services/storyLibrary';
import { noteManualSave } from '../src/services/reviewPrompt';

const mocked = storyLibrary.noteManualSave as jest.Mock;

describe('noteManualSave', () => {
  beforeEach(() => { jest.useFakeTimers(); mocked.mockReset(); });
  afterEach(() => { jest.useRealTimers(); });

  it('notifies native code only after the delay', () => {
    mocked.mockResolvedValue(false);
    noteManualSave(1500);
    expect(mocked).not.toHaveBeenCalled();
    jest.advanceTimersByTime(1499);
    expect(mocked).not.toHaveBeenCalled();
    jest.advanceTimersByTime(1);
    expect(mocked).toHaveBeenCalledTimes(1);
  });

  it('ignores a rejected native call', async () => {
    mocked.mockRejectedValue(new Error('native failure'));
    noteManualSave(0);
    expect(() => jest.advanceTimersByTime(0)).not.toThrow();
    await Promise.resolve();
  });

  it('ignores a native call that throws synchronously', () => {
    mocked.mockImplementation(() => { throw new Error('bridge failure'); });
    noteManualSave(0);
    expect(() => jest.advanceTimersByTime(0)).not.toThrow();
  });

  it('does nothing when the native method is unavailable', () => {
    const library = storyLibrary as { noteManualSave?: unknown };
    const original = library.noteManualSave;
    delete library.noteManualSave;
    noteManualSave(0);
    expect(() => jest.advanceTimersByTime(0)).not.toThrow();
    library.noteManualSave = original;
  });
});
