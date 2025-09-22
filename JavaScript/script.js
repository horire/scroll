
const pageHight = document.documentElement.scrollHeight;
const viewHight = document.documentElement.clientHeight;
const bar = document.querySelector('#bar');

const scrollPercent = () => {
  const scrolled = window.scrollY;
  // console.log(`${scrolled}スクロールされました`);
  const percentage = scrolled / (pageHight - viewHight) * 100;
  bar.style.width = `${percentage}%`;
};

window.addEventListener('scroll', scrollPercent);