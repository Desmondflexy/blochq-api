export function generateNDigits(n: number) {
    return String(Math.floor(Math.random() * 10 ** n)).padStart(n, "0");
}
