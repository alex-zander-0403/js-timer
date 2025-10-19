const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

const monthNames = [
  "январь",
  "февраль",
  "март",
  "апрель",
  "май",
  "июнь",
  "июль",
  "август",
  "сентябрь",
  "октябрь",
  "ноябрь",
  "декабрь",
];

// функция для форматирования данных в формат '00'
function formatData(data) {
  return String(data).padStart(2, "0");
}

// -------------------------------------------------------------------------------

const timer = (year, month, day, hours, minutes) => {
  // переводим месяц в числовое значение и определяем кол-во секунд от 1970 до цели
  const monthIndex = monthNames.indexOf(month);
  const targetDate = new Date(year, monthIndex, day, hours, minutes);
  // определяем кол-во секунд от 1970 до сейчас
  const now = new Date();
  // вычисляем разницу
  let leftTime = targetDate - now;

  if (leftTime <= 0) {
    alert("время истекло");
    return;
  }

  const interval = setInterval(() => {
    leftTime -= 1000;

    // рассчитываем дни, часы и минуты из полученных миллисекунд (leftTime)
    const days = Math.floor(leftTime / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (leftTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((leftTime % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((leftTime % (1000 * 60)) / 1000);

    // преобразовываем полученные данные в формат '00'
    const formattedDays = formatData(days);
    const formattedHours = formatData(hours);
    const formattedMinutes = formatData(minutes);
    const formattedSeconds = formatData(seconds);

    // используем отформатированные данные в html
    daysEl.textContent = formattedDays;
    hoursEl.textContent = formattedHours;
    minutesEl.textContent = formattedMinutes;
    secondsEl.textContent = formattedSeconds;

    // конец таймера
    if (leftTime <= 0) {
      clearInterval(interval);
      alert("время истекло");
      return;
    }
  }, 1000);
};

const year = prompt("введите год").trim();
const month = prompt("введите месяц текстом (например: 'январь', 'март')")
  .toLowerCase()
  .trim();
const day = prompt("введите число месяца");
const time = prompt("введите время в формате чч:мм").trim();

if (year && month && day && time) {
  const splitTime = time.split(":");
  const hours = splitTime[0];
  const minutes = splitTime[1];

  // логи введенного времени
  console.log(year, month, day, time);

  timer(year, month, day, hours, minutes);
} else {
  alert("вы ввели не все данные");
}

// timer(2025, "декабрь", 31, 24, 0);
