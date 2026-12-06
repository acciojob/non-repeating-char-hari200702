function firstNonRepeatedChar(str) {
 // Write your code here
	if(str[0]!=str[1]){
		console.log(0)
		return
	}
	for(let i = 1; i<str.length-1;i++){
		if(str[i]!=str[i-1] && str[i]!=str[i+1]){
			console.log(i)
			return
		}
	}

	console.log("")
	return
}
// const input = prompt("Enter a string");
// alert(firstNonRepeatedChar(input)); 
