const words=["software","developer tools","digital experiences","new possibilities"];
const wordNode=document.querySelector("#rotating-word");
let wordIndex=0;
if(wordNode&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
  setInterval(()=>{wordNode.classList.add("word-out");setTimeout(()=>{wordIndex=(wordIndex+1)%words.length;wordNode.textContent=words[wordIndex];wordNode.classList.remove("word-out");},220);},2400);
}
const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();
const revealTargets=document.querySelectorAll(".section-heading,.about-grid,.work-intro,.project-card,.stack-layout,.contact-panel");
revealTargets.forEach(el=>el.classList.add("reveal"));
if("IntersectionObserver"in window){
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");revealObserver.unobserve(entry.target);}}),{threshold:.12});
  revealTargets.forEach(el=>revealObserver.observe(el));
  const navLinks=[...document.querySelectorAll(".nav a")];
  const sections=navLinks.map(link=>document.querySelector(link.getAttribute("href"))).filter(Boolean);
  const navObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)navLinks.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+entry.target.id));}),{rootMargin:"-35% 0px -55% 0px"});
  sections.forEach(section=>navObserver.observe(section));
}else revealTargets.forEach(el=>el.classList.add("visible"));