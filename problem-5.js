function topScorer(players) {
  // এখানে তোমার কোড লিখবে
if(!Array.isArray(players) || players.length === 0){
    return "Invalid";
}

let hightScore = players[0]

for(let player of players){
if(player.points > hightScore.points){
    hightScore = player;
}
}

return hightScore.name.toUpperCase()
}

// console.log(topScorer([{name:"Rakib",points:34},{name:"Farhan",points:41}]));
// console.log(topScorer([{name:"Mim",points:12},{name:"Tania",points:9}]));
// console.log(topScorer([]));
// console.log(topScorer("players"));
