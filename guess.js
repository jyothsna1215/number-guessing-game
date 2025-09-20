const mini=1;
const maxi=100;
const answer=Math.floor(Math.random()*(maxi-mini)+mini);

let cnt=0;
let guess;
let running=true;

while(running){
    guess=window.prompt(`Guess a number between ${maxi}-${mini}`);
    guess=Number(guess);
    if(isNaN(guess)){
        window.alert("Please enter a valid number");
    }
    else if(guess<mini || guess>maxi){
        window.alert("Please enter a valid number");
    }
    else{
        cnt++;
        if(guess<answer){
            window.alert("Too Low.Try again!");
        }
        else if(guess>answer){
            window.alert("Too High.Try again!");
        }
        else{
            window.alert(`Your guess is correct and you guessed the number in ${cnt} attempts`);
        }
    }
}