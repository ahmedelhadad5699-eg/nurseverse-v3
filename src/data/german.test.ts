import { GERMAN_DECKS } from './german';
import { GERMAN_AUDIO } from './germanAudio';

describe('German decks', () => {
  it('has one audio clip for every card', () => {
    for (const d of GERMAN_DECKS) for (const c of d.cards) expect(GERMAN_AUDIO[c.id]).toBeDefined();
    expect(Object.keys(GERMAN_AUDIO)).toHaveLength(48);
  });
});
