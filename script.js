function firstNonRepeatedChar(str) {
 // Write your code here
	if(str[0]!=str[1]){
		return (str[0])
	}
	for(let i = 1; i<str.length-1;i++){
		if(str[i]!=str[i-1] && sr[i]!=str[i+1]){
			return str[i]
		}
	}

	return ""
}
// const input = prompt("Enter a string");
// alert(firstNonRepeatedChar(input)); 
