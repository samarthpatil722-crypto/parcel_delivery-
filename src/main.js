import './index.css';

function initCalculator() {
  const distanceInput = document.getElementById('distance');
  const weightInput = document.getElementById('weight');
  
  const distDisplay = document.getElementById('dist-display');
  const weightDisplay = document.getElementById('weight-display');
  const distCostDisplay = document.getElementById('dist-cost');
  const weightCostDisplay = document.getElementById('weight-cost');
  const totalPriceDisplay = document.getElementById('total-price');
  const formTotalPriceDisplay = document.getElementById('form-total-price');
  const bookBtn = document.getElementById('book-btn');
  
  // Modal elements
  const modal = document.getElementById('booking-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalMessage = document.getElementById('modal-message');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const modalIconContainer = document.getElementById('modal-icon-container');
  const modalIcon = document.getElementById('modal-icon');

  if (!distanceInput || !weightInput || !distDisplay || !weightDisplay || !distCostDisplay || !weightCostDisplay || !totalPriceDisplay) {
    console.error('Missing elements for calculator');
    return;
  }

  function calculatePrice() {
    const distVal = Number(distanceInput.value) || 0;
    const weightVal = Number(weightInput.value) || 0;
    
    const distCost = distVal * 6;
    const weightCost = weightVal * 3;
    const totalPrice = distCost + weightCost;

    distDisplay.textContent = distVal.toString();
    weightDisplay.textContent = weightVal.toString();
    distCostDisplay.textContent = `${distVal} × 6 = ₹${distCost}`;
    weightCostDisplay.textContent = `${weightVal} × 3 = ₹${weightCost}`;
    totalPriceDisplay.textContent = `₹${totalPrice}`;
    
    if (formTotalPriceDisplay) {
      formTotalPriceDisplay.textContent = `₹${totalPrice}`;
    }
    
    return totalPrice;
  }

  distanceInput.addEventListener('input', calculatePrice);
  weightInput.addEventListener('input', calculatePrice);
  
  if (bookBtn && modal) {
    bookBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const total = calculatePrice();
      
      if (total === 0) {
        modalTitle.textContent = "Missing Information";
        modalTitle.className = "text-2xl font-bold text-red-600 mb-2";
        modalIconContainer.className = "w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4";
        modalIcon.className = "fas fa-exclamation-triangle text-2xl text-red-600";
        modalMessage.innerHTML = "Please enter <strong>Distance</strong> and <strong>Weight</strong> to calculate the price before booking.";
      } else {
        modalTitle.textContent = "Booking Confirmed!";
        modalTitle.className = "text-2xl font-bold text-gray-900 mb-2";
        modalIconContainer.className = "w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4";
        modalIcon.className = "fas fa-check text-2xl text-green-600";
        modalMessage.innerHTML = `Total Price: <strong>₹${total}</strong><br><br>Our executive will contact you shortly to pick up your parcel.`;
      }
      
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    });
  }
  
  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener('click', () => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    });
  }
  
  // Initialize with 0
  calculatePrice();
}

// Module scripts are deferred, so the DOM is usually parsed by the time they run.
// However, to be absolutely safe, we can still check document.readyState.
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCalculator);
} else {
  // If we are here, the DOM is already ready.
  // We use setTimeout to ensure any other synchronous scripts have finished.
  setTimeout(initCalculator, 0);
}

