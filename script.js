// document.getElementById('contactForm').addEventListener('submit', function(e) {
//     e.preventDefault();


//     const name = this.name.value.trim();
//     const email = this.email.value.trim();
//     const mobile = this.mobile.value.trim();
//     const youAre = this['you-are'].value;

//     const comment = this.comment.value.trim();









//     if (!name) return alert('Please enter your name.');
//     if (!email.includes("@") || !email.includes(".")) 
//         return alert('Please enter a valid email.');

//     if (!mobile) return alert('Please enter your mobile number.');
//     if (!youAre) return alert('Please select who you are.');
//     if (!comment) return alert('Please enter your comment.');

//     const formData = { name, email, mobile, youAre, comment };








//     let submissions = JSON.parse(localStorage.getItem('contactSubmissions')) || [];
//     submissions.push(formData);



//     localStorage.setItem('contactSubmissions', JSON.stringify(submissions));







//     alert('Thank you!saved locally.');
//     this.reset();
// });

const hamburger = document.getElementById("hamburger");
const navlists = document.getElementById("navlists");

hamburger.addEventListener("click", () => {
  navlists.classList.toggle("active");
});












// book ride //




  let selecteService = null;

  function selecteeService(element) {

   
  
    if (selecteService) {
      selecteService.style.backgroundColor = "";
    }

    selecteService = element;
    selecteService.style.backgroundColor = "#facc15";
  }








  let selectedService = "";

  function selectService(service,payment) {
      selectedService = service;

  }

function bookride() {
  const pickup = document.getElementById("pickup").value;
  const drop = document.getElementById("drop").value;

  if (!pickup || !drop) {
    alert("⚠️ Please select both Pickup and Drop locations.");
    return;
  }

  if (pickup === drop) {
    alert("⚠️ Pickup and Drop cannot be the same.");
    return;
  }

  if (!selectedService) {
    alert("⚠️ Please select a service.");
    return;
  }

  const price = {
    "Bike": 150,
    "Auto": 300,
    "Cab Economy": 1000,
    "Car Premium": 2500
  };

  const amount = price[selectedService]*100;


  var options = {
    key: "rzp_test_RHNupp6aBk5c2b", 
    amount: amount,
    currency: "INR",
    name: "Rapido Booking",
    description: `Ride from ${pickup} to ${drop} (${selectedService})`,
    image: "https://upload.wikimedia.org/wikipedia/commons/8/89/Rapido_logo.png",
    handler: function (response) {
      alert(
        `✅ Payment Successful!\nRide booked successfully.\nFrom: ${pickup}\nTo: ${drop}\nService: ${selectedService}\nPayment ID: ${response.razorpay_payment_id}`
      );
    },
    prefill: {
      name: "Sanjay",
      email: "joysanjay006@gmail.com",
      contact: "9876543210",
    },
    theme: {
      color: "#00f2deff",
    },

  
  };

  var rzp1 = new Razorpay(options);

  rzp1.open();
}


