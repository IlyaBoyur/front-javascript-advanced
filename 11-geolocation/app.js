'use strict';
/*
Сделайте функцию получения координат пользователя,
использую Geolocation API, но преобразовав его в Promise.
*/
const page = {
    geoLocation: document.querySelector(".geoLocation")
}


function getGeoLocation() {
    return new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
            position => {resolve(position);},
            () => {reject(new Error('Координаты недоступны'))},
        )
    })
};

getGeoLocation()
    .then(position => {
        const poseText = `${position.coords.latitude}, ${position.coords.longitude}`;
        page.geoLocation.textContent = poseText;
    })
    .catch(error => {
        page.geoLocation.textContent = error.message;
    });
