let java = {};

for (let i = 1; i <= 10; i++) {
    let name = prompt(`Введите ваше имя ${i}`);
    let age = prompt(`Введите ваш возраст ${i}`);

    java[`Пользователь ${i}`] = {
        name: name,
        age: age
    };

    console.log(`Пользователь ${i}`);
    console.log(`Имя ${name}`);
    console.log(`Возраст ${age}`);
}

console.log(java);