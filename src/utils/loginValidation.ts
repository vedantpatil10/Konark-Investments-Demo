export function validateDemo(code: string, user: string, password: string, answer: string, challenge: string): string | null {
  if (!code.trim()) return 'Please complete every field.';
  if (code !== 'vk') return 'Incorrect demo credentials.';
  if (!user.trim()) return 'Please complete every field.';
  if (user !== 'vk') return 'Incorrect demo credentials.';
  if (!password.trim()) return 'Please complete every field.';
  if (password !== '1779') return 'Incorrect demo credentials.';
  if (!answer.trim()) return 'Please complete every field.';
  if (answer.trim().toUpperCase() !== challenge) return 'The demo code does not match.';
  return null;
}
