const celsius: number[] = [0, 10, 20, 25, 30, 35, 40];

const fahrenheit = celsius.map(c => (c * 9 / 5) + 32);

console.log("Temperaturas en Celsius:", celsius);
console.log("Temperaturas en Fahrenheit:", fahrenheit);