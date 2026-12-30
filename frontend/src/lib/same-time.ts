/**
 * Waits until a fixed time has passed since the start. A failed login or a wrong code then always
 * takes equally long, and the speed of the answer does not give away which emails exist.
 */
export async function sameTime(started: number, total = 1500): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, total - (Date.now() - started)));
}
