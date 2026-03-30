
document.addEventListener('DOMContentLoaded', () => {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => observer.observe(el));

  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();

  const role = document.getElementById('typed-role');
  if(role){
    const words = [
      'Assistant Professor',
      'Machine Learning Enthusiast',
      'Data Structures Educator',
      'AI & NLP Researcher'
    ];
    let wordIndex = 0, charIndex = 0, deleting = false;

    function typeLoop(){
      const current = words[wordIndex];
      role.textContent = current.substring(0, charIndex);

      if(!deleting && charIndex < current.length){
        charIndex++;
      } else if(deleting && charIndex > 0){
        charIndex--;
      } else if(!deleting && charIndex === current.length){
        deleting = true;
        setTimeout(typeLoop, 1200);
        return;
      } else {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
      setTimeout(typeLoop, deleting ? 45 : 90);
    }
    typeLoop();
  }
});
