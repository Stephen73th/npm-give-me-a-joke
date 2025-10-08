const giveMeAJoke = require ('give-me-a-joke');
const colors = require('colors');

const chosenColor = process.argv[2] || 'rainbow';

giveMeAJoke.getRandomDadJoke ((joke)=>{
    console.log(joke[chosenColor]);
});

