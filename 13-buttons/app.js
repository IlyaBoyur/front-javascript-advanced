/*
Сделать 5 кнопок с текстом “Нажми меня” и div,
где отображается число нажатий (по умолчанию 0).

При нажатии кнопки, текст на ней меняется на “Нажата!”.
У всех остальных – “Нажми меня”.

С нажатием любой кнопки счётчик увеличивается на 1.
*/
BTN_CONTENT = 'Нажми меня';
BTN_CONTENT_PRESSED = 'Нажата';
BTN_CLASS = 'clickBtn';


class Button {
    constructor(domObject) {
        this.element = domObject;
    }

    static createButtons(parent, count=5) {
        for (const i in Array.from({length: count})) {
            const obj = document.createElement('button');
            obj.classList.add(BTN_CLASS);
            obj.textContent = BTN_CONTENT;
            parent.append(obj);
        }
        return parent;
    }

    activate() {
        this.element.classList.add('active');
        this.element.textContent = BTN_CONTENT_PRESSED;
    }

    deactivate() {
        this.element.classList.remove('active');
        this.element.textContent = BTN_CONTENT;
    }
}


class Counter {
    constructor(domObject) {
        this.element = domObject;
    }

    clear() {
        this.element.textContent = 0;
    }

    advance() {
        const value = Number(this.element.textContent);
        this.element.textContent = value + 1;
    }
}


document.addEventListener('DOMContentLoaded', () => {
    const buttonsBlock = document.querySelector('.buttonsBlock');
    if (!buttonsBlock) {return;}
    Button.createButtons(buttonsBlock);

    const counterObj = document.querySelector('.counter');
    if (!counterObj) {return;}
    const counter = new Counter(counterObj);
    counter.clear();


    buttonsBlock.addEventListener('click', function (event) {
        const btn = event.target.closest(`.${BTN_CLASS}`);
        if (!btn || !buttonsBlock.contains(btn)) {
            return;
        }

        [...btn.parentElement.children].forEach(b => {
            if (!b.classList.contains(BTN_CLASS)) {
                return;
            };
            (new Button(b)).deactivate();
            
        });
        (new Button(btn)).activate();
        counter.advance();
    })
});