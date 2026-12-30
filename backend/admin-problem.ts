/** Something the admin can put right. The message is shown on the screen, next to the field if there is one. */
export class AdminProblem extends Error {
  constructor(message: string, readonly field?: string) {
    super(message);
  }
}
