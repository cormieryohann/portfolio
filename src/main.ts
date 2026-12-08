import './style.css';
import { drawPassions, drawTopo, drawWall } from './hero';
import { drawProfile } from './profile';
import { renderProjects } from './projects';
import { renderSkills } from './skills';
import { initActiveNav, initContact, initCounters, initReveal, initTheme } from './ui';

document.documentElement.classList.add('js');

initTheme();
drawTopo();
drawWall();
drawPassions();
renderProjects();
renderSkills();
drawProfile();
initActiveNav();
initReveal();
initCounters();
initContact();
