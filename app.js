document.addEventListener('DOMContentLoaded', function () {
  const burger = document.querySelector('.burger');
  const menu = document.querySelector('.mobile-menu');

  if (!burger || !menu) return; // безопасно — если нет элементов, ничего не делаем

  burger.addEventListener('click', () => {
    const isActive = burger.classList.toggle('active');
    menu.classList.toggle('active', isActive);

    // доступность
    burger.setAttribute('aria-expanded', isActive ? 'true' : 'false');
    menu.setAttribute('aria-hidden', isActive ? 'false' : 'true');
  });

  // клавиатурная доступность: Enter / Space
  burger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      burger.click();
    }
  });
});


var modalBtns = document.querySelectorAll('.header-button');
modalBtns.forEach(function(btn) {
    btn.onclick = function() {
        document.getElementById('myModal').style.display = 'block';
    }
});

document.querySelector('.close-btn').onclick = function() {
    document.getElementById('myModal').style.display = 'none';
}

window.onclick = function(event) {
    if (event.target == document.getElementById('myModal')) {
        document.getElementById('myModal').style.display = 'none';
    }
}