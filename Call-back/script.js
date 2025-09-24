// ek function ko agar aap ek aur function bhyj de rehy ho parameter mein to wo parameter wala function call-back function kehlata hai


// call-back
function keuchDerBadChalega(fnc) {
  setTimeout(fnc,
    Math.floor(Math.random() * 30) * 1000
  );
}
keuchDerBadChalega(function (){
  console.log("Hey");
});

//call-back hell

function profileLekarAao(username, cb) {  
  console.log("Fetching profile please wait...");  
  setTimeout(() => {
    cb({id:12122, age: 24, email: "huihui@arguments.com"});
  }, 2000)
}

function saraPostLekarAao(userid, cb) {
  console.log("Fetching posts please wait...");
  setTimeout(() => {
    cb(["post1", "post2", "post3"]);
  }, 2000)
} 
function savedpostnikalo(userid, cb) {
  console.log("Fetching saved posts please wait...");
  setTimeout(() => {
    cb(["savedPost1", "savedPost2"]);
  }, 2000)
}

profileLekarAao("Ankit", function (data) {
  console.log(data);
    saraPostLekarAao(data.id, function (posts) {
      console.log(posts);
      savedpostnikalo(data.id, function (savedposts) {
        console.log(savedposts);
      });
   });
})