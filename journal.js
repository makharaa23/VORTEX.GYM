const journalStorageKey = 'vortex-gym-journal';
const calendarElement = document.getElementById('calendar');
const calendarTitle = document.getElementById('calendar-title');
const selectedDateLabel = document.getElementById('selected-date');
const entryList = document.getElementById('journal-entries');
const statusMessage = document.getElementById('journal-status');
const journalForm = document.getElementById('journal-form');
const weekdayNames = {
  en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  ka: ['ორშ', 'სამ', 'ოთხ', 'ხუთ', 'პარ', 'შაბ', 'კვი'],
  ru: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']
};
const today = new Date();
let selectedDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
let entries = [];
let storageReady = true;

function translate(key, values) {
  return window.vortexI18n ? window.vortexI18n.t(key, values) : key;
}

function currentLocale() {
  return window.vortexI18n ? window.vortexI18n.getLocale() : 'en-US';
}

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatDate(date) {
  return new Intl.DateTimeFormat(currentLocale(), {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  }).format(date);
}

function formatDateKey(key) {
  const [year, month, day] = key.split('-').map(Number);
  return formatDate(new Date(year, month - 1, day));
}

function setStatus(message, isError) {
  statusMessage.textContent = message;
  statusMessage.classList.toggle('is-error', isError);
}

function saveEntries(nextEntries) {
  try {
    localStorage.setItem(journalStorageKey, JSON.stringify(nextEntries));
    entries = nextEntries;
    return true;
  } catch (error) {
    console.error('Unable to save workout journal.', error);
    setStatus('Could not save your journal. Check your browser storage and try again.', true);
    return false;
  }
}

function renderCalendar() {
  const year = selectedDate.getFullYear();
  const month = selectedDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const offset = (firstDay.getDay() + 6) % 7;
  const selectedKey = dateKey(selectedDate);
  const todayKey = dateKey(today);

  calendarTitle.textContent = new Intl.DateTimeFormat(currentLocale(), {
    month: 'long',
    year: 'numeric'
  }).format(firstDay);
  calendarElement.replaceChildren();

  const language = window.vortexI18n ? window.vortexI18n.getLanguage() : 'en';
  weekdayNames[language].forEach(name => {
    const weekday = document.createElement('span');
    weekday.className = 'calendar-weekday';
    weekday.textContent = name;
    calendarElement.append(weekday);
  });

  for (let blank = 0; blank < offset; blank += 1) {
    const emptyCell = document.createElement('span');
    emptyCell.className = 'calendar-blank';
    emptyCell.setAttribute('aria-hidden', 'true');
    calendarElement.append(emptyCell);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(year, month, day);
    const key = dateKey(date);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'calendar-day';
    button.setAttribute('aria-label', formatDate(date));
    button.setAttribute('aria-pressed', String(key === selectedKey));
    button.textContent = String(day);

    if (key === selectedKey) button.classList.add('is-selected');
    if (key === todayKey) {
      button.classList.add('is-today');
      button.setAttribute('aria-current', 'date');
    }
    if (entries.some(entry => entry.date === key)) button.classList.add('has-entry');

    button.addEventListener('click', () => {
      selectedDate = date;
      render();
    });
    calendarElement.append(button);
  }
}

function renderEntries() {
  const dayEntries = entries
    .filter(entry => entry.date === dateKey(selectedDate))
    .sort((left, right) => left.time.localeCompare(right.time));

  selectedDateLabel.textContent = formatDate(selectedDate);
  document.getElementById('total-workouts').textContent = dayEntries.length;
  document.getElementById('total-minutes').textContent = dayEntries.reduce((sum, entry) => sum + entry.duration, 0);
  document.getElementById('total-calories').textContent = dayEntries.reduce((sum, entry) => sum + entry.caloriesBurned, 0);
  entryList.replaceChildren();

  if (!dayEntries.length) {
    const empty = document.createElement('li');
    empty.className = 'journal-empty';
    empty.textContent = 'No workouts logged for this day yet.';
    entryList.append(empty);
    return;
  }

  dayEntries.forEach(entry => {
    const item = document.createElement('li');
    item.className = 'journal-entry-item';

    const card = document.createElement('details');
    card.className = 'journal-entry-card';
    const summary = document.createElement('summary');
    const title = document.createElement('span');
    title.className = 'journal-entry-title';
    title.textContent = entry.type;
    const preview = document.createElement('span');
    preview.className = 'journal-entry-preview';
    preview.textContent = translate('{time} · {duration} min · {calories} kcal burned', {
      time: entry.time,
      duration: entry.duration,
      calories: entry.caloriesBurned
    });
    summary.append(title, preview);

    const details = document.createElement('div');
    details.className = 'journal-entry-details';

    function addDetail(label, value) {
      const row = document.createElement('p');
      row.className = 'journal-detail-line';
      const name = document.createElement('span');
      name.textContent = label;
      const detailValue = document.createElement('strong');
      detailValue.textContent = value;
      row.append(name, detailValue);
      details.append(row);
    }

    addDetail('Date', formatDateKey(entry.date));
    addDetail('Time', entry.time);
    addDetail('Workout', entry.type);
    addDetail('Duration', translate('{value} minutes', { value: entry.duration }));
    addDetail('Calories burned', translate('{value} kcal', { value: entry.caloriesBurned }));
    if (entry.caloriesConsumed !== null) {
      addDetail('Calories consumed', translate('{value} kcal', { value: entry.caloriesConsumed }));
    }
    if (entry.notes) {
      const note = document.createElement('p');
      note.className = 'journal-entry-note';
      note.textContent = entry.notes;
      details.append(note);
    }

    const removeButton = document.createElement('button');
    removeButton.className = 'journal-delete';
    removeButton.type = 'button';
    removeButton.textContent = 'Delete';
    removeButton.setAttribute('aria-label', translate('Delete {type} workout at {time}', {
      type: translate(entry.type),
      time: entry.time
    }));
    removeButton.addEventListener('click', () => {
      if (saveEntries(entries.filter(current => current.id !== entry.id))) {
        setStatus('Workout removed.', false);
        render();
      }
    });

    details.append(removeButton);
    card.append(summary, details);
    item.append(card);
    entryList.append(item);
  });
}

function render() {
  renderCalendar();
  renderEntries();
}

function changeMonth(offset) {
  const day = selectedDate.getDate();
  const targetMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + offset, 1);
  const lastDay = new Date(targetMonth.getFullYear(), targetMonth.getMonth() + 1, 0).getDate();
  selectedDate = new Date(targetMonth.getFullYear(), targetMonth.getMonth(), Math.min(day, lastDay));
  render();
}

document.getElementById('previous-month').addEventListener('click', () => changeMonth(-1));
document.getElementById('next-month').addEventListener('click', () => changeMonth(1));

journalForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!storageReady) {
    setStatus('Journal storage is unavailable, so this workout cannot be saved.', true);
    return;
  }

  const formData = new FormData(journalForm);
  const caloriesConsumedValue = formData.get('caloriesConsumed');
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    date: dateKey(selectedDate),
    time: formData.get('time'),
    duration: Number(formData.get('duration')),
    type: formData.get('type'),
    caloriesBurned: Number(formData.get('caloriesBurned')),
    caloriesConsumed: caloriesConsumedValue === '' ? null : Number(caloriesConsumedValue),
    notes: String(formData.get('notes')).trim()
  };

  if (saveEntries([...entries, entry])) {
    journalForm.reset();
    setStatus('Workout saved to your journal.', false);
    render();
  }
});

document.addEventListener('vortex-language-change', render);

try {
  const savedEntries = localStorage.getItem(journalStorageKey);
  if (savedEntries) {
    const parsedEntries = JSON.parse(savedEntries);
    if (!Array.isArray(parsedEntries)) throw new TypeError('Journal data must be an array.');
    entries = parsedEntries;
  }
} catch (error) {
  storageReady = false;
  journalForm.querySelector('button[type="submit"]').disabled = true;
  console.error('Unable to load workout journal.', error);
  setStatus('Could not load saved journal data. Your existing data has been left unchanged.', true);
}

render();
