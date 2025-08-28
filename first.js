let shortbtn=document.getElementById("short-btn");
let reloadbtn=document.getElementById("reload-btn");
shortbtn.addEventListener("click",function(){
    let longUrl=document.getElementById("longUrl").value;
    let apiurl=`https://tinyurl.com/api-create.php?url=${encodeURIComponent(longUrl)}`;
    let shorttext=document.getElementById("shortUrl");
   fetch(apiurl)
   .then(response=>response.text())
   .then(shorturl=>{
    shorttext.value=shorturl;
   })
   .catch(error=>console.error("error",error));
})
reloadbtn.addEventListener("click",function(){
    location.reload();
})
// aryan gupta bca 1 sec-EA