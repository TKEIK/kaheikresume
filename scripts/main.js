// Animations
AOS.init({
  anchorPlacement: 'top-left',
  duration: 1000
});

// Add your javascript here

// Age: worked out from the birthday each time the page opens, so it never goes stale
(function () {
  var el = document.getElementById('age');
  if (!el) return;
  var b = el.getAttribute('data-birthday').split('-').map(Number); // [year, month, day]
  var now = new Date();
  var age = now.getFullYear() - b[0];
  var month = now.getMonth() + 1;
  if (month < b[1] || (month === b[1] && now.getDate() < b[2])) age--; // birthday not reached yet this year
  el.textContent = age;
})();
