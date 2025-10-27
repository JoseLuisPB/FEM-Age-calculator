// Queryselectors
const dayLabel = document.querySelector('#dayLabel');
const dayInput = document.querySelector('#dayInput');
const dayError = document.querySelector('#dayError');
const totalDays = document.querySelector('#totalDays');
const monthLabel = document.querySelector('#monthLabel');
const monthInput = document.querySelector('#monthInput');
const monthError = document.querySelector('#monthError');
const totalMonths = document.querySelector('#totalMonths');
const yearLabel = document.querySelector('#yearLabel');
const yearInput = document.querySelector('#yearInput');
const yearError = document.querySelector('#yearError');
const totalYears = document.querySelector('#totalYears');

const requiredField = 'This field is required';

function handleInputMaxLength(input, maxLength){
  if (input.value.length > maxLength){
    input.value = input.value.slice(0, input.maxLength)
  }
}

function setData(){
  resetErrors();

  if(!areFilledAllFields()){
    resetDates();
    return
  }

  if(areAllInputValuesAllowed() && isValidDate()){
    totalDays.innerHTML = `<span class="number-output">${calculateDaysDifference()}</span> days`;
    totalMonths.innerHTML = `<span class="number-output">${calculateMonthsDifference()}</span> months`;
    totalYears.innerHTML = `<span class="number-output">${new Date().getFullYear() - yearInput.value}</span> years`;
    return
  }
  resetDates();
}

function areFilledAllFields(){
  let allFieldsAreFilled = true;

  if(!+dayInput.value > 0){
    allFieldsAreFilled = false;
    handleDayError(requiredField);
  }

  if(!+monthInput.value > 0){
    allFieldsAreFilled = false;
    handleMonthError(requiredField);
  }

  if(!+yearInput.value > 0){
    allFieldsAreFilled = false;
    handleYearError(requiredField);
  }

  return allFieldsAreFilled;
}

function resetDates(){
  totalYears.innerHTML = '<span class="number-output">--</span> years';
  totalMonths.innerHTML = '<span class="number-output">--</span > months';
  totalDays.innerHTML = '<span class="number-output">--</span> days';
}

function areAllInputValuesAllowed(){
  let inputsAreValid = true;

  if(!isValidDay()){
    handleDayError('Must be a valid day');
    inputsAreValid = false;
  }
  if(!isValidMonth()){
    handleMonthError('Must be a valid month');
    inputsAreValid = false;
  }
  if(!isValidYear()){
    handleYearError('Must be in the past');
    inputsAreValid = false;
  }

  return inputsAreValid;
};

function isValidDay(){
  
  if(monthHas31Days()){
    return isDateInRange(1, 31);
  } 
  if(monthHas30Days()){
    return isDateInRange(1, 30);
  }
  
  //February
  if(+dayInput.value === 29){
    return isLeapYear();
  } else {
    return isDateInRange(1, 28);
  }

}

function monthHas31Days(){
  const monthsWith31days = [0,2,4,6,7,9,11];
  return monthsWith31days.includes(+monthInput.value - 1);
}

function isDateInRange(lowestValue, highestValue){
  return +dayInput.value >= lowestValue && +dayInput.value <= highestValue;
}

function monthHas30Days(){
  const monthsWith30days = [3,5,8,10];
  return monthsWith30days.includes(+monthInput.value - 1);
}

function isLeapYear(){
  return new Date(+yearInput.value, 1, 29).getDate() === 29;
}

function isValidMonth(){
  const isMonthValueInValidRange = +monthInput.value >= 1 && +monthInput.value <= 12;
  return isMonthValueInValidRange;
} 

function isValidYear(){
  return +yearInput.value < new Date().getFullYear();
} 

function isValidDate(){
  const today = new Date().setHours(0,0,0,0);
  const inputDate = new Date(+yearInput.value, +monthInput.value - 1, +dayInput.value).setHours(0,0,0,0);

  return inputDate <= today;
}

function calculateDaysDifference(){
  let daysDifference = new Date().getDate() - +dayInput.value;
    if( daysDifference < 0){
      daysDifference = daysDifference * -1;
    }
  return daysDifference;
}

function calculateMonthsDifference(){
  let monthDifference = (new Date().getMonth() + 1) - +monthInput.value;
    if( monthDifference < 0){
      monthDifference = 12 - (monthDifference * -1);
    }
  return monthDifference;
}

function resetErrors(){
  dayLabel.classList.remove('label-error');
  dayInput.classList.remove('input-error');
  monthLabel.classList.remove('label-error');
  monthInput.classList.remove('input-error');
  yearLabel.classList.remove('label-error');
  yearInput.classList.remove('input-error');
  dayError.classList.add('hide-element');
  monthError.classList.add('hide-element');
  yearError.classList.add('hide-element');
}

function handleDayError(error){
  dayError.classList.remove('hide-element');
  dayLabel.classList.add('label-error');
  dayInput.classList.add('input-error');
  dayError.innerHTML = error;
}

function handleMonthError(error) {
  monthError.classList.remove('hide-element');
  monthLabel.classList.add('label-error');
  monthInput.classList.add('input-error');
  monthError.innerHTML = error;
}

function handleYearError(error){
  yearError.classList.remove('hide-element');
  yearLabel.classList.add('label-error');
  yearInput.classList.add('input-error');
  yearError.innerHTML = error;
}

