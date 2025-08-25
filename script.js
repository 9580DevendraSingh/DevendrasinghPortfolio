// year
  document.getElementById('year').textContent = new Date().getFullYear();

  // contact demo
  function sendMessage(e){
    e.preventDefault();
    const fd = new FormData(e.target);
    alert(`Thanks ${fd.get('name')}! I will get back to you at ${fd.get('email')}.`);
    e.target.reset();
    return false;
  }