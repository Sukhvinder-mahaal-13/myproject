function colorChange(){
    let element= document.querySelector("button");
    element.innerText="downloaded.";
    element.style.color="white";
if(element.style.backgroundColor==="#C4E2F5"){
    element.style.backgroundColor="red";
}
else{
    element.style.backgroundColor="#FF0000";
}
}