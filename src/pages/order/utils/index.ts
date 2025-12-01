export function toClassFormat(value: string) {
  return value
    .split(' ')
    .map((value) => value.toLowerCase())
    .join('-');
}
