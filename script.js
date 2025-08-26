let count = 0;
let innerText= document.querySelector(".inner")

innerText.innerHTML=count
let interval = setInterval(()=>{
    count +=1
    innerText.innerHTML=count
    innerText.style.width = count + "%"; // set width to match count
    if(count==100){
        clearInterval(interval)
    }

},200)
