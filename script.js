const headerEl = document.getElementById("header");
const newTimerBtn = document.getElementById("new-timer-btn");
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

// создание интервала
let currentInterval = null;

const timer = (year, month, day, hours, minutes) => {
  // очищаем старый интервал
  if (currentInterval) {
    clearInterval(currentInterval);
  }

  // переводим месяц в числовое значение и определяем кол-во секунд от 1970 до цели
  const monthIndex = monthNames.indexOf(month);
  if (monthIndex === -1) {
    alert("Некорректное название месяца");
    return;
  }

  const targetDate = new Date(year, monthIndex, day, hours, minutes);
  // определяем кол-во секунд от 1970 до сейчас
  const now = new Date();
  // вычисляем разницу
  let leftTime = targetDate - now;

  if (leftTime <= 0) {
    alert("время истекло");
    return;
  }

  currentInterval = setInterval(() => {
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
      clearInterval(currentInterval);
      alert("время истекло");
      return;
    }
  }, 1000);
};

// default таймер до нг 2025-26
timer(2025, "декабрь", 31, 23, 59);

newTimerBtn.addEventListener("click", initNewTimer);

function initNewTimer() {
  const year = prompt("введите год").trim();
  const month = prompt("введите месяц текстом (например: 'январь', 'март')")
    .toLowerCase()
    .trim();
  const day = prompt("введите число месяца");
  const time = prompt("введите время в формате чч:мм").trim();

  if (year && month && day && time) {
    const splitTime = time.split(":");
    const hours = parseInt(splitTime[0]);
    const minutes = parseInt(splitTime[1]);

    // Валидация времени
    if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
      alert("Некорректное время! Часы: 0-23, минуты: 0-59");
      return;
    }

    // Валидация дня
    const monthIndex = monthNames.indexOf(month);
    if (monthIndex !== -1) {
      const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
      if (day < 1 || day > daysInMonth) {
        alert(`В месяце ${month} только ${daysInMonth} дней!`);
        return;
      }
    }

    timer(year, month, day, hours, minutes);

    headerEl.textContent = "Осталось времени:";
  } else {
    alert("вы ввели не все данные");
  }
}
