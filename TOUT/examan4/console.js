const btnCambi=document.getElementById("btnCambi");
const btnColor=document.getElementById("btnColor");
const utent=document.getElementById("card1");


btnCambia.addEventListener('click', function() {
    fetch('https://jsonplaceholder.typicode.com/users/5') 
        .then(response => response.json())
        .then(user => {
            
            const nameDiv = utent.querySelector('.name');
            const emailDiv = utent.querySelector('.email');
            
            nameDiv.innerText = user.name;
            emailDiv.innerText = user.email;
        })
        .catch(err => console.error("Error:", err));
});


btnColor.addEventListener('click', function() {
    
    utent.style.backgroundColor = "gold"; 
    utent.style.color = "black";

});

