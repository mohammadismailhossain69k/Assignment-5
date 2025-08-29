document.getElementById("btn-call").addEventListener("click", function () {
  alert("Emergency-Service.netify.app says:\n\nCalling National Emergency Service");

});

const callBtn = document.getElementById("btn-call");
  const coinValue = document.getElementById("btn-call");

  callBtn.addEventListener("click", function() {
    let currentCoins = parseInt(coinValue.innerText);

    // if else condition
    if (currentCoins >= 20) {
      currentCoins = currentCoins - 20; 
      coinValue.innerText = currentCoins;
      alert("কল করা হচ্ছে")
    } else {
      alert("কয়েন শেষ হয়ে গেছে!"); // else case
    }
  })


  // copy button js

  let copyBtn = document.getElementById("btn-copy");

  copyBtn.addEventListener("click", function () {
    let nationalText = document.getElementById("national").innerText;
    let numberText = document.getElementById("number-section").innerText;

    let fullText = nationalText + " - " + numberText; 
    
    navigator.clipboard.writeText(fullText).then(() => {
      alert("কপি হয়েছে: " + fullText);
    }).catch(err => {
      alert("কপি করতে সমস্যা হয়েছে ");
    });
  });


  