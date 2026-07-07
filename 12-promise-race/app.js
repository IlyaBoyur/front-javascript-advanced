/*
Создать функцию race(), которая будет принимать массив Promise,
и возвращать первый успешно выполненный или отклоненный.
*/

function race(promises) {
    return new Promise((resolve, reject) => {
        return promises.map(p => {
            return p
                .then(data => resolve(data))
                .catch(error => reject(error))
        });
    });
}


function promiseExample(id) {
    return new Promise((resolve, reject) => {
        const result = Math.random();
        if (result < 0.5) {
            // переводит в блок catch
            reject(new Error(`error:${id}`));
        }
        // переводит в блок then
        resolve(`success:${id}`);
    });
}


(async () => {
    const result = await race([
        promiseExample(1),
        promiseExample(2),
        promiseExample(3)
    ]);
    console.log(result);
})();
