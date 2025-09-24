// Promises ->  App ek promiss bnate ho jo ki do states me se ek state me jaa sakta hei and wo yaa to resolve hoga yaa to reject hoga ab wo kya hoga ye to waket hi btayga per hume dono ke liye code likhna padta hei

let pr = new Promise( function(resolve, rej) {
    setTimeout(() =>{
      let rn = Math.floor(Math.random() * 10);
      if(rn > 5) {
        resolve("resolve with " + rn);
      }else rej ("reject with" + rn);
    }, 2000);
});

pr.then( function(val) {
    console.log(val);
});

// Agar promise reject hota to hum catch me likhte
pr.catch( function(val) {
    console.log(val);
});