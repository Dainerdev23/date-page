const fecha = new Date();

const dia = fecha.getDate();
const mes = fecha.getMonth() +1;
const año = fecha.getFullYear();

const day = document.getElementById("day")
day.textContent = dia

const month = document.getElementById("Month")
month.textContent = mes

const year = document.getElementById("Year")
year.textContent = año

