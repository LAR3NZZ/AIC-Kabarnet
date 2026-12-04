document.addEventListener('DOMContentLoaded', () => {
  const amountButtons = document.querySelectorAll('.amount-btn');
  const customAmount = document.getElementById('custom-amount');

  amountButtons.forEach((button) => {
    button.addEventListener('click', () => {
      amountButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
      if (customAmount) {
        customAmount.value = button.textContent.trim();
      }
    });
  });

  
  
});
