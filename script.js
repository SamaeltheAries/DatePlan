function showPlan(option) {
  document.getElementById('optionsPage').classList.remove('active');
  if(option === 1) {
    document.getElementById('page1').classList.add('active');
  } else if(option === 2) {
    document.getElementById('page1b').classList.add('active');
  }
}

function nextPage(nextPageId) {
  const pages = document.querySelectorAll('.page');
  pages.forEach(page => page.classList.remove('active'));
  document.getElementById(nextPageId).classList.add('active');
}

function backToOptions() {
  const pages = document.querySelectorAll('.page');
  pages.forEach(page => page.classList.remove('active'));
  document.getElementById('optionsPage').classList.add('active');
}