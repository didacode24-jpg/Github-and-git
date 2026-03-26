  
  
  const resultBtn = document.getElementById("result")
  const increaseBtn = document.getElementById("increase");
  const decreaseBtn = document.getElementById("decrease");
  const resetBtn = document.getElementById("reset");
  
  let count = 0;

  increaseBtn.addEventListener("click",increase)
  function increase(){
  count++;
    resultBtn.value  = count
    resultBtn.classList.add("increase")
  }
 decreaseBtn.addEventListener("click",decrease)
 function decrease(){
    count--;
    resultBtn.value = count;
    resultBtn.classList.add("decrease");
    increaseBtn.classList.add("decrease");
 }
 resetBtn.addEventListener("click",reset)
 function reset(){
    count = 0
    resultBtn.value = count;
    resultBtn.classList.remove("increase")
 }
