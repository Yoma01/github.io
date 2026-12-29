const stateGrid=document.querySelector('#state-grid');
'AK AL AR AZ CA CO CT DE FL GA HI IA ID IL IN KS KY LA MA MD ME MI MN MO MS MT NC ND NE NH NJ NM NV NY OH OK OR PA RI SC SD TN TX UT VA VT WA WI WV WY'.split(' ').forEach(state=>{
 const tile=document.createElement('span');tile.textContent=state;stateGrid.appendChild(tile);
});
const menuToggle=document.querySelector('.nav-toggle');
const nav=document.getElementById('main-nav');
function shutMenu(){menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Open navigation');nav.classList.remove('open')}
menuToggle.addEventListener('click',()=>{if(menuToggle.getAttribute('aria-expanded')==='true'){shutMenu();return}menuToggle.setAttribute('aria-expanded','true');menuToggle.setAttribute('aria-label','Close navigation');nav.classList.add('open')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',shutMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')shutMenu()});

const certificateDialog=document.getElementById('certificate-dialog');
const certificateImage=document.getElementById('certificate-image');
const certificateTitle=document.getElementById('certificate-title');
const certificateOriginal=document.getElementById('certificate-original');
const certificateClose=document.querySelector('.certificate-close');
let activeCertificateLink=null;
document.querySelectorAll('.certificate-link').forEach(link=>link.addEventListener('click',event=>{
 if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||typeof certificateDialog.showModal!=='function')return;
 event.preventDefault();
 activeCertificateLink=link;
 const title=link.dataset.certificate;
 certificateTitle.textContent=title;
 certificateImage.src=link.href;
 certificateImage.alt=title+' certificate';
 certificateOriginal.href=link.href;
 certificateDialog.showModal();
 certificateClose.focus();
}));
certificateClose.addEventListener('click',()=>certificateDialog.close());
certificateDialog.addEventListener('click',event=>{if(event.target===certificateDialog)certificateDialog.close()});
certificateDialog.addEventListener('close',()=>{if(activeCertificateLink)activeCertificateLink.focus();activeCertificateLink=null;certificateImage.removeAttribute('src')});
