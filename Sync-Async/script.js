// sync async 

// aisha code jo line by line chalti hai sync code kahte hain
console.log("1");
console.log("2");
console.log("3");

// async code wo hota hai jo line by line nahi chalta set time out ka use hota hei 
setTimeout(() => {
    console.log("async code");
}, 2000);