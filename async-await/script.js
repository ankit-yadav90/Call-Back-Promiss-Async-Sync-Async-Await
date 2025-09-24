let pr = new Promise( function(resolve, rej) {
    setTimeout(() =>{
      let rn = Math.floor(Math.random() * 10);
      if(rn > 5) {
        resolve("resolve with " + rn);
      }else rej ("reject with " + rn);
    }, 2000);
});

async function f() {
    try {
        let val = await pr;
        console.log(val);
    } catch(err) {
        console.log(err);
    } 
}

f();