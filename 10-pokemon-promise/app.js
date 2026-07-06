'use strict';
/*
Изучив принцип работы с промисами, ваша задача — улучшить код из предыдущего домашнего задания.
В предыдущем задании вы получали информацию о покемоне,
затем получали данные о его первом умении (нулевая обилика) и,
наконец, по ссылке из этой информации извлекали описание умения на английском языке.
В отличие от предыдущего подхода, где использовались колбэки,
сейчас необходимо реализовать этот же функционал, используя цепочки промисов.
Обратите особое внимание на обработку возможных ошибок,
например, если сервер не ответит.
Улучшенный подход должен предусматривать корректную обработку исключительных ситуаций.
*/
const BASE_URL = 'https://pokeapi.co/api/v2/pokemon/ditto';
const MSG_STATUS_ERROR = 'Ошибка ответа, статус:';
const MSG_NETWORK_ERROR = 'Возникла сетевая ошибка запроса';
const MSG_JSON_PARSE_ERROR = 'Возникла ошибка: невалидный JSON';
const MSG_FINISHED = 'Запрос завершен.';

/* parsers */
function parseJSON(response) {
    if (!response.ok) {
        throw Error(MSG_STATUS_ERROR + response.status);
    }
    try {
        return response.json()
    } catch (error) {
        throw new Error(`${MSG_JSON_PARSE_ERROR}: ${response.text()}`);
    }
}


/* API handlers */
function getFirstAbilityUrl(data){
    const { abilities } = data;
    if (0 === abilities.length) {
        return;
    }
    return abilities[0]?.ability?.url;
}


function getEffect(data){
    const enEffectEntries = data['effect_entries'].filter(ee => ee?.language?.name === 'en');
    if (0 === enEffectEntries.length) {
        return '';
    }
    return enEffectEntries[0]?.effect;
}


/* utils */
function getPokemonEffect(url, method='GET') {
    fetch(url, {method})
    .then(
        response => parseJSON(response),
        () => {throw new Error(MSG_NETWORK_ERROR);}
    )
    .then(data => fetch(getFirstAbilityUrl(data)))
    .then(
        response => parseJSON(response),
        () => {throw new Error(MSG_NETWORK_ERROR);}
    )
    .then(data => getEffect(data))
    .then(effect => console.log(effect))
    .catch(error => console.log(error.message))
    .finally(() => console.log(MSG_FINISHED));
};


/* main */
(function() {
    getPokemonEffect(BASE_URL);
})();
