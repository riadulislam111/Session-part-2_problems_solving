function countMentions(post) {
  // Write your code 
  if(typeof post !== "string") {
    return "Invalid";
  }

  let words = post.split(" ");

  const mentions = words.filter(word => word.startsWith("@"));
//   console.log(mentions);
let longestMention = "";
 mentions.forEach((mention) => {
    const tag = mention.slice(1);
    if(tag.length > longestMention.length){
        longestMention = tag
    }
 })

 const result = {mentionCount: mentions.length, longestMention: longestMention}

 return result
}

// console.log(countMentions("Great work @alice @bob_the_builder"));
// console.log(countMentions("No mentions here"));
// console.log(countMentions("@a @bb data science"));
// console.log(countMentions(456));
// console.log(countMentions(["@x"]));