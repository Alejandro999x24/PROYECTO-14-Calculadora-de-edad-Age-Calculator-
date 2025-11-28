/* Globals from CDN */
const { DateTime } = luxon;

// Inicializar flatpickr en el input (evitar el date picker nativo)
flatpickr('#birthdate', {
  dateFormat: 'd/m/Y',
  maxDate: 'today',
  altInput: false,
  allowInput: false
});

const form = document.getElementById('ageForm');
const input = document.getElementById('birthdate');
const result = document.getElementById('result');
const error = document.getElementById('error');

function calculateAge(birthDt, nowDt){
  let years = nowDt.year - birthDt.year;
  let months = nowDt.month - birthDt.month;
  let days = nowDt.day - birthDt.day;

  if (days < 0){
    const prevMonth = nowDt.minus({ months: 1 });
    days += prevMonth.daysInMonth;
    months -= 1;
  }
  if (months < 0){
    months += 12;
    years -= 1;
  }

  return { years, months, days };
}

form.addEventListener('submit', function(e){
  e.preventDefault();
  result.textContent = '';
  error.textContent = '';

  const val = input.value && input.value.trim();
  if (!val){
    error.textContent = 'Please select your birth date.';
    return;
  }

  // flatpickr format 'd/m/Y' -> parse with Luxon using 'dd/MM/yyyy'
  const birth = DateTime.fromFormat(val, 'd/M/yyyy');
  const now = DateTime.now();

  if (!birth.isValid){
    error.textContent = 'Invalid date format.';
    return;
  }
  if (birth > now){
    error.textContent = 'Birth date cannot be in the future.';
    return;
  }

  const age = calculateAge(birth, now);
  result.textContent = `You are ${age.years} years ${age.months} months ${age.days} days old`;
});
