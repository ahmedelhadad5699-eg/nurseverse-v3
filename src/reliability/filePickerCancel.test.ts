/**
 * filePickerCancel (v96): cancelling the OS file dialog must settle
 * the picker exactly once; choosing a file must never be cancelled
 * by a later window focus.
 */
import { watchForFilePickerCancel, type FileInputLike, type WindowLike } from './filePickerCancel';

class FakeTarget {
  listeners = new Map<string, Set<() => void>>();
  addEventListener(type: string, listener: () => void) {
    if (!this.listeners.has(type)) this.listeners.set(type, new Set());
    this.listeners.get(type)!.add(listener);
  }
  removeEventListener(type: string, listener: () => void) {
    this.listeners.get(type)?.delete(listener);
  }
  emit(type: string) {
    [...(this.listeners.get(type) ?? [])].forEach((fn) => fn());
  }
}

function fakeInput(files: { length: number } | null = null) {
  const target = new FakeTarget();
  const input = Object.assign(target, { files }) as unknown as FileInputLike & FakeTarget;
  return input;
}

describe('watchForFilePickerCancel', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('cancel event settles exactly once', () => {
    const input = fakeInput();
    const win = new FakeTarget() as unknown as WindowLike & FakeTarget;
    const onCancel = jest.fn();
    watchForFilePickerCancel(input, onCancel, { windowLike: win });
    input.emit('cancel');
    input.emit('cancel');
    win.emit('focus');
    jest.advanceTimersByTime(5000);
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('window focus with no file chosen settles after the grace period (old browsers)', () => {
    const input = fakeInput(null);
    const win = new FakeTarget() as unknown as WindowLike & FakeTarget;
    const onCancel = jest.fn();
    watchForFilePickerCancel(input, onCancel, { windowLike: win, focusGraceMs: 600 });
    win.emit('focus');
    jest.advanceTimersByTime(599);
    expect(onCancel).not.toHaveBeenCalled();
    jest.advanceTimersByTime(1);
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('focus with a chosen file never cancels (change is handling it)', () => {
    const input = fakeInput({ length: 1 });
    const win = new FakeTarget() as unknown as WindowLike & FakeTarget;
    const onCancel = jest.fn();
    watchForFilePickerCancel(input, onCancel, { windowLike: win });
    win.emit('focus');
    jest.advanceTimersByTime(5000);
    expect(onCancel).not.toHaveBeenCalled();
  });

  it('cleanup after a chosen file disarms both paths', () => {
    const input = fakeInput({ length: 1 });
    const win = new FakeTarget() as unknown as WindowLike & FakeTarget;
    const onCancel = jest.fn();
    const cleanup = watchForFilePickerCancel(input, onCancel, { windowLike: win });
    cleanup();
    input.emit('cancel');
    win.emit('focus');
    jest.advanceTimersByTime(5000);
    expect(onCancel).not.toHaveBeenCalled();
  });

  it('works with no window (cancel event only)', () => {
    const input = fakeInput();
    const onCancel = jest.fn();
    watchForFilePickerCancel(input, onCancel, { windowLike: null });
    input.emit('cancel');
    expect(onCancel).toHaveBeenCalledTimes(1);
  });
});
