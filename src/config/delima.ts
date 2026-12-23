export const TEACHER_ACCESS_PASSWORD = 'CFT80018088';

export function verifyTeacherPassword(input: string): boolean {
  return input.trim() === TEACHER_ACCESS_PASSWORD;
}
