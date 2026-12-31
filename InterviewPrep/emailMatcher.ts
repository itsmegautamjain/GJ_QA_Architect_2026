let validEmail: string = `itsmegautamjain@gmail.com`;
let invalidEmail: string = `itsmegautamjain.gmail.com`;

const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (invalidEmail.includes(`@`)) {
    console.log(`Given Email ${invalidEmail} is valid`);
} else {
    console.log(`Given Email ${invalidEmail} is invalid`);
}

if (validEmail.includes(`@`)) {
    console.log(`Given Email ${validEmail} is valid`);
} else {
    console.log(`Given Email ${validEmail} is invalid`);
}

console.log(`Given Email ${validEmail} is a valid Email -> ${regex.test(validEmail)}`);
console.log(`Given Email ${invalidEmail} is a valid Email -> ${regex.test(invalidEmail)}`);