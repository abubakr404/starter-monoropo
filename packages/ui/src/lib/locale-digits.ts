/** Map Western digits to Eastern Arabic digits for AR display. */
export function toEasternDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]!);
}
