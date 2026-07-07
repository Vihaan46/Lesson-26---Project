function sub(a, b){
    return a-b
};
function abav(a, b){
    return sub(a, b)*2
};
let result = abav(16, 32);
document.getElementById("demo").innerHTML = result
