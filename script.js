function firstNonRepeatedChar(str) {
 // Write your code here
	if(str[0]!=str[1]){
		console.log(str[0])
	}
	for(let i = 1; i<str.length-1;i++){
		if(str[i]!=str[i-1] && sr[i]!=str[i+1]){
			console.log(str[i])
		}
	}
}
// const input = prompt("Enter a string");
// alert(firstNonRepeatedChar(input)); 
