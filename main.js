// product bar
  const productBar = document.getElementById('product-bar');
const navbarHeight = document.getElementById('navbar').offsetHeight;

window.addEventListener('scroll', () => {
  if (window.scrollY === 0) {
    productBar.style.top = `${navbarHeight}px`;
  } else {
    productBar.style.top = '0px';
  }
});


// end product bar