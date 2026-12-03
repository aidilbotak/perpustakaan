document.addEventListener('DOMContentLoaded',()=>{
 const sidebar=document.getElementById('sidebar');
 document.getElementById('menuToggle')?.addEventListener('click',()=>sidebar?.classList.toggle('open'));
 document.querySelectorAll('[data-open]').forEach(btn=>btn.addEventListener('click',()=>document.getElementById(btn.dataset.open)?.classList.add('open')));
 document.querySelectorAll('[data-close]').forEach(btn=>btn.addEventListener('click',()=>btn.closest('.modal-backdrop')?.classList.remove('open')));
 document.querySelectorAll('.modal-backdrop').forEach(backdrop=>backdrop.addEventListener('click',e=>{if(e.target===backdrop)backdrop.classList.remove('open')}));
 document.querySelectorAll('[data-dismiss]').forEach(btn=>btn.addEventListener('click',()=>btn.closest('.alert')?.remove()));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.modal-backdrop.open').forEach(m=>m.classList.remove('open'))});
 document.querySelectorAll('form.modal-form').forEach(form=>form.addEventListener('submit',e=>{if(!form.reportValidity())e.preventDefault()}));
});
