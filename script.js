document.addEventListener('DOMContentLoaded', () => {
  const scheduleContainer = document.getElementById('schedule');
  const searchInput = document.getElementById('searchInput');

  const talks = window.talkData;
  let schedule = [];
  let currentTime = new Date();
  currentTime.setHours(10, 0, 0, 0); // Event starts at 10:00 AM

  function formatTime(date) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  talks.forEach((talk, index) => {
    const startTime = new Date(currentTime);
    const endTime = new Date(startTime.getTime() + talk.duration * 60000);
    schedule.push({ ...talk, startTime, endTime, type: 'talk' });

    currentTime = endTime;

    if (index === 2) { // Lunch break after the 3rd talk
      const lunchStartTime = new Date(currentTime);
      const lunchEndTime = new Date(lunchStartTime.getTime() + 60 * 60000);
      schedule.push({ title: 'Lunch Break', startTime: lunchStartTime, endTime: lunchEndTime, type: 'break' });
      currentTime = lunchEndTime;
    } else if (index < talks.length - 1) { // 10-minute break after each talk
      const breakStartTime = new Date(currentTime);
      const breakEndTime = new Date(breakStartTime.getTime() + 10 * 60000);
      schedule.push({ title: 'Break', startTime: breakStartTime, endTime: breakEndTime, type: 'break' });
      currentTime = breakEndTime;
    }
  });

  function renderSchedule(filteredSchedule) {
    scheduleContainer.innerHTML = '';
    filteredSchedule.forEach(item => {
      const itemDiv = document.createElement('div');
      itemDiv.classList.add('schedule-item');
      if (item.type === 'break') {
        itemDiv.classList.add('break');
        itemDiv.innerHTML = `
          <p>${item.title}</p>
          <div class="time">${formatTime(item.startTime)} - ${formatTime(item.endTime)}</div>
        `;
      } else {
        itemDiv.innerHTML = `
          <div class="time">${formatTime(item.startTime)} - ${formatTime(item.endTime)}</div>
          <h2>${item.title}</h2>
          <div class="speakers">By: ${item.speakers.join(', ')}</div>
          <div class="category">
            ${item.category.map(cat => `<span>${cat}</span>`).join('')}
          </div>
          <div class="description">${item.description}</div>
        `;
      }
      scheduleContainer.appendChild(itemDiv);
    });
  }

  searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredTalks = schedule.filter(item => {
      if (item.type === 'break') {
        return true;
      }
      return item.category.some(cat => cat.toLowerCase().includes(searchTerm));
    });
    renderSchedule(filteredTalks);
  });

  renderSchedule(schedule);
});
