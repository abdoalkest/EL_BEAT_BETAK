
const purchasesButton = document.getElementById('Property_Purchases_buttn');
const purchasesSeeMore = document.getElementById('Property_Purchases_see_more');
const hotelButton = document.getElementById('Hotel_buttn');
const hotelSeeMore = document.getElementById('Hotel_see_more');
const rentalsButton = document.getElementById('Property_Rentals_buttn');
const rentalsSeeMore = document.getElementById('Property_Rentals_see_more');
purchasesButton.addEventListener('click', () => {
  purchasesSeeMore.classList.toggle('Property_Purchases_active');
  if (purchasesSeeMore.classList.contains('Property_Purchases_active')) {
    purchasesButton.textContent = "See More";
  }else {
    purchasesButton.textContent = "Show Less";
  }
});

rentalsButton.addEventListener('click', () => {
  rentalsSeeMore.classList.toggle('Property_Rentals_active');
  if (purchasesSeeMore.classList.contains('Property_Purchases_active')) {
    purchasesButton.textContent = "See More";
  }else {
    purchasesButton.textContent = "Show Less";
  }
});

hotelButton.addEventListener('click', () => {
  hotelSeeMore.classList.toggle('Hotel_active');
  if (purchasesSeeMore.classList.contains('Property_Purchases_active')) {
    purchasesButton.textContent = "See More";
  }else {
    purchasesButton.textContent = "Show Less";
  }
});

const form = document.getElementById('contactForm');

form.addEventListener('submit', function(event) {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.classList.add('was-validated');
  } else {
    alert('Form submitted successfully!');
    form.reset(); 
    form.classList.remove('was-validated'); 
  }
});


