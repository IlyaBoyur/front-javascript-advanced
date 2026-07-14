/* 
Сделайте сборку для упражнения из предыдущего ДЗ (User и Tasks) через rollup,
при этом оформив команду в package.json 
– npm run build - для запуска rollup и
- npm start - для запуска live-server.

Все необходимые dev зависимости для работы должны быть установлены.

Предыдущее задание для референса:

Создайте 3 файла:

user.js – содержит класс User, который в constructor принимает Task и метод do(), который вызывает у Task метод run().
task.js – содержит класс Task с методом run(), который выводит в консоль заданной в constructor сообщение.
index.js - создаёт Task, а затем User с этим Task и вызывает у User метод do().

*/
class Task {
    constructor(message) {
        this.message = message;
    }

    run() {
        console.log(this.message);
    }
}
class User {
    constructor(task) {
        this.task = task;
    }
    do() {
        this.task.run();
    };
}

const task = new Task('Писать код');
const user = new User(task);
user.do();
