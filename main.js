const dayInput = document.querySelector('#dayInput');
const monthInput = document.querySelector('#monthInput');
const yearInput = document.querySelector('#yearInput');
const totalYears = document.querySelector('#totalYears');
const totalMonths = document.querySelector('#totalMonths');
const totalDays = document.querySelector('#totalDays');
const minimumYearAllowed = 1900;

let dayInputNumberValue;
let monthInputNumberValue;
let yearInputNumberValue;

function handleInputMaxLength(input, maxLength){
  if (input.value.length > maxLength){
    input.value = input.value.slice(0, input.maxLength)
  }
}

function setData(){

  if(fieldsGreaterThanZero()){
    dayInputNumberValue = +dayInput.value;
    monthInputNumberValue = +monthInput.value;
    yearInputNumberValue = +yearInput.value;
  } else {
    resetDates();
    return
  }
  
  if(areAllInputValuesAllowed() && isValidDate()){
    totalDays.innerHTML = `<span class="purple">${calculateDaysDifference()}</span class="purple"> days`;
    totalMonths.innerHTML = `<span class="purple">${calculateMonthsDifference()}</span class="purple"> months`;
    totalYears.innerHTML = `<span class="purple">${new Date().getFullYear() - yearInput.value}</span class="purple"> years`;
    return
  }
  resetDates();
}

function fieldsGreaterThanZero(){
  return dayInput.value > 0 && monthInput.value > 0  && yearInput.value > 0 ;
}

function resetDates(){
  totalYears.innerHTML = '-- years';
  totalMonths.innerHTML = '-- months';
  totalDays.innerHTML = '-- days';
}

function areAllInputValuesAllowed(){
  return isValidDay() && isValidMonth() && isValidYear();
}

function isValidDay(){
  
  
  if(monthHas31Days()){
    return isDateInRange(1, 31);
  } 
  if(monthHas30Days){
    return isDateInRange(1, 30);
  }
  
  //February
  if(dayInputNumberValue === 29){
    return isLeapYear();
  } else {
    return isDateInRange(1, 28);
  }

}

function monthHas31Days(){
  const monthsWith31days = [0,2,4,6,7,9,11];
  return monthsWith31days.includes(monthInput.value - 1)
}

function isDateInRange(lowestValue, highestValue){
  return dayInputNumberValue >= lowestValue && dayInputNumberValue <= highestValue;
}

function monthHas30Days(){
  const monthsWith30days = [3,5,8,10];
  return monthsWith30days.includes(monthInput.value - 1);
}

function isLeapYear(){
  return new Date(yearInput.value, 1, 29).getDate() === 29;
}

function isValidMonth(){
  const isMonthValueInValidRange = monthInputNumberValue > 0 && monthInputNumberValue <= 12;
  return isMonthValueInValidRange;
} 

function isValidYear(){
  return yearInputNumberValue >= minimumYearAllowed;
} 

function isValidDate(){
  let today = new Date().setHours(0,0,0,0);
  let inputDate = new Date(yearInputNumberValue, monthInputNumberValue - 1, dayInputNumberValue).setHours(0,0,0,0);

  return inputDate <= today;
}

function calculateDaysDifference(){
  let daysDifference = new Date().getDate() - dayInputNumberValue;
    if( daysDifference < 0){
      daysDifference = daysDifference * -1;
    }
  return daysDifference;
}

function calculateMonthsDifference(){
  let monthDifference = (new Date().getMonth() + 1) - monthInputNumberValue;
    if( monthDifference < 0){
      monthDifference = 12 - (monthDifference * -1);
    }
  return monthDifference;
}

