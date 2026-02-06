console.log("This is my script");
// let result = 
// //   tag: "",
// //   free: false,
// //   role: false,
// //   user: "akshaykumar",
// //   email: "akshaykumar@codewithharry.com",
// //   score: 0.64,
// //   state: "undeliverable",
// //   domain: "codewithharry.com",
// //   reason: "invalid_mailbox",
// //   mx_found: true,
// //   catch_all: null,
// //   disposable: false,
// //   smtp_check: false,
// //   did_you_mean: "",
// //   format_valid: true,
// response;



submitBtn.addEventListener("click", async (e) => {
    e.preventDefault()
  console.log("Clicked!");
  resultCont.innerHTML = `<img width= "233" src="img/loading.svg" alt="" >`
  let key = "ema_live_2UjqDVhXoYr1vX4hX1T9PmWuyqHMCbrdwKZsaI7y";
  let email = document.getElementById("username").value;
 
  let url = `https://api.emailvalidation.io/v1/info?apikey=${key}&email=${email}`;
 try{
    let res = await fetch(url)
    console.log("Response status:", res.status);
  if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
  let response = await res.json();
  console.log("API response:", response);
  let result = response;
  let str = ``;
  for (key of Object.keys(result)) {
    if(result[key] !== "" && result[key]!== " "){
      str = str + `<div>${key}: ${result[key]}</div>`;
    }
    
  }
//   console.log(str);
  resultCont.innerHTML = str;}
  catch(error){
    console.error("error fetching Data", error);
    resultCont.innerHTML = `<div style="color:red;">Failed to validate email. Please  try again.</div>`;



  }
});
