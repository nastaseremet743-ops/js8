"use strict";

const xValues = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5];
const yValues = [];

for (const x of xValues) {
    const y = x ** 2;
    yValues.push(y);
}

const data = {
    labels: xValues,
    datasets: [{
        label: 'Graph',
        data: yValues,
        fill: false,
        borderColor: 'rgb(75, 192, 192)',
        tension: 0.1
    }]
};

const config = {
    type: 'line',
    data
};

const ctx = document.querySelector("#graph");
if (ctx) {
    const chart = new Chart(ctx, config);
}