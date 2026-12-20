import { isAllowedRegistration, isGmailAddress } from './registrationPolicy';
describe('registration policy', () => {
  it('allows only Gmail for email registration', () => {
    expect(isGmailAddress('Learner@Gmail.com')).toBe(true);
    expect(isGmailAddress('learner@googlemail.com')).toBe(true);
    expect(isGmailAddress('learner@yahoo.com')).toBe(false);
    expect(isGmailAddress('learner@gmail.com.evil.test')).toBe(false);
  });
  it('allows Google and Facebook providers, rejects others', () => {
    expect(isAllowedRegistration('google', 'learner@yahoo.com')).toBe(true);
    expect(isAllowedRegistration('facebook', 'learner@yahoo.com')).toBe(true);
    expect(isAllowedRegistration('github', 'learner@gmail.com')).toBe(false);
    expect(isAllowedRegistration(undefined, 'learner@gmail.com')).toBe(false);
  });
});
