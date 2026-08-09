function cricketMatchResult(teamXRuns, teamYRuns) {
  // Write your code here…
  if(typeof teamXRuns !== "number" || typeof teamYRuns !== "number"){
    return "Invalid"
  }

if(teamXRuns > teamYRuns) {
    return "Team X Won"
}else if(teamYRuns > teamXRuns) {
    return "Team Y Won"
}else if(teamXRuns === teamYRuns){
    return "Tie"
}

}

// console.log(cricketMatchResult(150, 120));
// console.log(cricketMatchResult(120, 180));
// console.log(cricketMatchResult(160, 160));
// console.log(cricketMatchResult("150", 120));