const groups=[
{title:"Developer tools & software",icon:"fa-solid fa-code",items:[
["BinerEx","Modular Python toolkit with 200 feature modules for development, data, math, networking, and more."],
["DjangoPulse","Django monitoring and diagnostics toolkit with request insights, performance metrics, and developer utilities."],
["BinerCode","Collaborative cloud development workspace with a browser IDE, PHP API, and real-time collaboration."],
["BinerBrowser","Windows desktop browser built with Electron and Chromium, including workspaces and productivity tools."],
["BinerMail","PHP and MySQL webmail platform with mailbox management, SMTP, IMAP, and OAuth integration."],
["Hooshfa","Persian-first AI chat and model battle platform powered by OpenRouter."]
]},
{title:"Web platforms & digital products",icon:"fa-solid fa-layer-group",items:[
["IRAKODE","Persian programming platform for coding practice, browser-based editing, projects, and community learning."],
["FastMoon","Online assessment platform for creating, publishing, taking, and managing exams."],
["GLIDE Technology Group","Corporate website and administration platform backed by a PHP API and database."],
["Neurix","Persian-first AI chat application with a React frontend and PHP API integration."],
["BinerMention","Social networking product with web and Android clients plus a PHP backend."],
["Vatan Messenger","Cross-platform messaging client and related web/mobile product work."],
["BinerCraft Web","Corporate website and platform foundation for the BinerCraft ecosystem."]
]},
{title:"Minecraft projects & server development",icon:"fa-solid fa-cubes",items:[
["BinerCraft","Minecraft server and community ecosystem, including network and server-side development."],
["BinerLauncher","Electron desktop launcher for Minecraft Java Edition with local profiles and version launching."],
["BinerLauncher Android","Native Android foundation for a Minecraft Java Edition launcher."],
["ZentrixCraft","Minecraft community platform with a web frontend and separate API."],
["ZentrixPad","Windows Minecraft Java launcher with instance management and desktop tooling."],
["ZentrixPad Android","Android launcher project for Minecraft Java Edition."],
["ZentrixFun","Addon-friendly item framework for Paper servers, with a public API and custom item catalog."],
["ZFun / Slimefun United","Minecraft server plugin development and Slimefun ecosystem work."],
["ZentrixPlugins","Runtime plugin management and inspection tools for Paper servers."],
["Suddon","ZentrixFun addon focused on technology-themed content and catalog entries."],
["SuperLimbo","Velocity proxy authentication and virtual-session plugin."],
["VeloMessage","Private messaging plugin for Velocity proxies."],
["UtilityMC","Utility command plugin for Paper servers."],
["BinerExpantion","Minecraft server add-on project for extending in-game content."]
]},
{title:"Apps, experiments & other builds",icon:"fa-solid fa-flask",items:[
["Quist","Android game project with an Appwrite-backed service."],
["BattleField War","Persian-first strategy simulation bot with country management and a turn-based world model."],
["NeurixControl","Experimental local-first Windows desktop agent runtime and model research project."],
["Vatan Android","Flutter-based Android messaging client project."],
["Vatan Web & Desktop","Web and desktop messaging client built on Telegram's open client ecosystem."]
]}
];
const root=document.querySelector("#project-groups");
if(root){
 groups.forEach(group=>{
  const section=document.createElement("section");section.className="project-group";
  const heading=document.createElement("h3");heading.textContent=group.title;section.append(heading);
  const list=document.createElement("div");list.className="project-list";
  group.items.forEach(([name,description])=>{
   const card=document.createElement("article");card.className="project-item";
   const top=document.createElement("div");top.className="project-item-top";
   const icon=document.createElement("i");icon.className=group.icon;icon.setAttribute("aria-hidden","true");
   const label=document.createElement("small");label.textContent="PROJECT";
   top.append(icon,label);
   const title=document.createElement("h4");title.textContent=name;
   const text=document.createElement("p");text.textContent=description;
   card.append(top,title,text);list.append(card);
  });
  section.append(list);root.append(section);
 });
}
const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();
const links=[...document.querySelectorAll(".nav a")];
const sections=links.map(a=>document.querySelector(a.getAttribute("href"))).filter(Boolean);
if("IntersectionObserver"in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)links.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+entry.target.id));}),{rootMargin:"-25% 0px -65% 0px"});
 sections.forEach(section=>observer.observe(section));
}