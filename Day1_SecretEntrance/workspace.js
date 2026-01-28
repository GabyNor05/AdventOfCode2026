
var letter = '';
var number = 0;

import data from "./data.json" with { type: "json" };
const inputArr = data.puzzle_input;

function splitString(input){
    var letter = input.charAt(0);
    var number = parseInt(input.slice(1));
    return {letter, number};
}

function getInstruction(inputArr){
    let {letter, number} = splitString(inputArr[0]);
    return {letter, number};
}


function moveDial(instruction){
    const {letter, number} = instruction;
    var startpt = 50;
    var position = startpt;

    if(letter === 'R'){
        position = (position - number + 100) % 100;
    } else if(letter === 'L'){
        position = (position + number) % 100;
    }
    return position;
}


console.log(moveDial(getInstruction(inputArr)));

