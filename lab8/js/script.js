
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) toggle.addEventListener('click', () => {
    const opened = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(opened));
  });

  document.querySelectorAll('.demo-form').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const status = form.querySelector('.form-status');
      if (status) status.textContent = 'Проверка пройдена. Это демонстрационная форма: серверная отправка не настроена.';
      else alert('Проверка пройдена. Это демонстрационная форма: серверная отправка не настроена.');
      form.reset();
    });
  });

  const friendsFilter = document.getElementById('friends-filter');
  const friendsTable = document.getElementById('friends-table');
  if (friendsFilter && friendsTable) friendsFilter.addEventListener('input', () => {
    const query = friendsFilter.value.toLocaleLowerCase('ru');
    friendsTable.querySelectorAll('tbody tr').forEach(row => {
      row.hidden = !row.cells[1].textContent.toLocaleLowerCase('ru').includes(query);
    });
  });

  const skillsTable = document.getElementById('skills-table');
  if (skillsTable) skillsTable.querySelectorAll('[data-sort]').forEach(button => {
    button.addEventListener('click', () => {
      const index = Number(button.dataset.sort);
      const body = skillsTable.tBodies[0];
      const rows = Array.from(body.rows);
      const ascending = button.dataset.direction !== 'asc';
      rows.sort((a, b) => a.cells[index].textContent.localeCompare(b.cells[index].textContent, 'ru', { numeric: true }) * (ascending ? 1 : -1));
      rows.forEach(row => body.appendChild(row));
      button.dataset.direction = ascending ? 'asc' : 'desc';
      button.textContent = button.textContent.replace(/[↑↓↕]/, ascending ? '↑' : '↓');
    });
  });

  const filter = document.getElementById('schedule-filter');
  const table = document.getElementById('schedule-table');
  if (filter && table) filter.addEventListener('input', () => {
    const query = filter.value.toLocaleLowerCase('ru');
    table.querySelectorAll('tbody tr').forEach(row => {
      row.hidden = !row.textContent.toLocaleLowerCase('ru').includes(query);
    });
  });

  const registration = document.getElementById('registration-form');
  if (registration) registration.addEventListener('submit', event => {
    event.preventDefault();
    if (!registration.reportValidity()) return;
    const pass = document.getElementById('password');
    const confirm = document.getElementById('password-confirm');
    const status = document.getElementById('registration-status');
    if (pass.value !== confirm.value) {
      confirm.setCustomValidity('Пароли не совпадают');
      confirm.reportValidity();
      confirm.setCustomValidity('');
      return;
    }
    status.textContent = 'Все поля заполнены корректно. Форма работает в демонстрационном режиме без создания аккаунта.';
    registration.reset();
  });
});
