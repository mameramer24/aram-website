const form = document.querySelector<HTMLFormElement>('#publishing');
if (form) setup(form);

function setup(form: HTMLFormElement) {
  const ar = document.documentElement.lang.startsWith('ar');
  const t = (a:string,b:string) => ar ? a : b;
  const dialog = form.querySelector('dialog')!;
  const quote = form.querySelector('fieldset')!;
  const details = form.querySelector('details')!;
  const status = dialog.querySelector('p[role=status]')!;
  const progress = dialog.querySelector('progress')!;
  const follow = dialog.querySelector<HTMLAnchorElement>('#follow-up')!;
  const upload = dialog.querySelector<HTMLButtonElement>('#upload')!;
  const close = dialog.querySelector<HTMLButtonElement>('#close-upload')!;
  const input = (name:string) => form.elements.namedItem(name) as HTMLInputElement;
  const pickers = [input('aab'),input('ipa')];
  const controls = (root:Element) => Array.from(root.querySelectorAll<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>('input,select,textarea'));
  const summary = (root:Element) => controls(root).map(el=>{
    if(el instanceof HTMLInputElement && el.type==='checkbox')
      return el.checked ? '✓ '+el.labels![0].innerText.trim() : '';
    const value = el instanceof HTMLSelectElement && el.value ? el.selectedOptions[0].text : el.value.trim();
    return value ? el.labels![0].querySelector('span')!.textContent+' — '+value : '';
  }).filter(Boolean).join('\n');
  const chat = (text:string) => 'https://wa.me/9647733506506?text='+encodeURIComponent(text);
  quote.disabled=false;
  let dirty=false;
  form.oninput=()=>{dirty=true};
  form.onreset=e=>{
    if(dirty && !confirm(t('حذف كل البيانات المختارة من النموذج؟','Discard all form entries?'))) return e.preventDefault();
    dirty=false;
    input('owner').setCustomValidity('');
    form.querySelector('details')!.open=true;
  };
  form.onsubmit=e=>{
    e.preventDefault();
    if(!dialog.open && controls(quote).every(el=>el.reportValidity()))
      window.open(chat(t('أطلب عرض سعر للنشر','Publishing quote request')+'\n'+summary(quote)),'_blank','noopener,noreferrer');
  };
  form.querySelector('#save-brief')!.addEventListener('click',()=>{
    const link=document.createElement('a');
    const block=(el:Element)=>summary(el).split('\n').map(line=>'    '+line).join('\n');
    const md=['# '+t('طلب نشر لدى آرام','ARAM publishing request'),block(quote),'## '+t('بيانات المتجر','Store listing'),block(details)].join('\n\n');
    link.href=URL.createObjectURL(new Blob([md],{type:'text/markdown;charset=utf-8'}));
    link.download='ARAM-publishing.md';
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),10000);
  });
  const api=form.dataset.api || 'https://aram-publishing.mameramer24.workers.dev';
  form.querySelector('#open-upload')!.addEventListener('click',()=>{
    if(!controls(quote).every(el=>el.reportValidity())) return;
    details.open=true;
    input('email').required=true;
    input('owner').setCustomValidity(input('owner').value.trim()?'':t('أدخل اسم صاحب الطلب','Enter the applicant’s name'));
    if(!controls(details).every(el=>el.reportValidity())) return;
    pickers.forEach((el,i)=>{
      el.disabled=input('store').value!=='3' && input('store').value!==String(i+1);
      el.closest('label')!.hidden=el.disabled;
      el.value='';
    });
    input('consent').checked=false;
    progress.hidden=follow.hidden=true;
    upload.hidden=false;
    upload.disabled=false;
    status.textContent='';
    dialog.showModal();
  });
  let busy=false;
  dialog.oncancel=e=>{if(busy)e.preventDefault()};
  close.onclick=()=>dialog.close();
  async function send(path:string,body:Blob|string,token=''){
    const response=await fetch(api+path,{method:'POST',headers:{'Content-Type':typeof body==='string'?'application/json':'application/octet-stream',...(token?{Authorization:'Bearer '+token}:{})},body,signal:AbortSignal.timeout(120000)});
    if(!response.ok) throw Error();
    return response.json();
  }
  upload.onclick=async()=>{
    if(busy||!controls(dialog).every(el=>el.reportValidity()))return;
    const files=pickers.filter(el=>!el.disabled).map(el=>({ext:el.name,file:el.files![0]}));
    if(files.some(({ext,file})=>!file.name.toLowerCase().endsWith('.'+ext)||file.size<22||file.size>2147483648)){
      status.textContent=t('تحقق من نوع الملف وحجمه.','Check file type and size.');return;
    }
    const name=input('name').value.trim();
    busy=close.disabled=upload.disabled=true;
    controls(dialog).forEach(el=>el.disabled=true);
    progress.hidden=false;
    progress.value=0;
    status.textContent=t('جارٍ تجهيز الرفع…','Preparing upload…');
    try {
      const {token,chunk}=await send('/start',JSON.stringify({
        name,owner:input('owner').value.trim(),email:input('email').value.trim(),store:input('store').value,consent:true,
        brief:summary(quote)+'\n'+summary(details),
        files:files.map(({ext,file})=>({ext,size:file.size}))
      }));
      if(!token||!Number.isSafeInteger(chunk)||chunk<=0)throw Error();
      const parts:Record<string,string[]>={};
      const total=files.reduce((n,x)=>n+x.file.size,0);
      let done=0;
      for(const {ext,file} of files){
        parts[ext]=[];
        for(let offset=0;offset<file.size;offset+=chunk){
          const blob=file.slice(offset,offset+chunk);
          const path='/part/'+ext+'/'+(parts[ext].length+1);
          const result=await send(path,blob,token).catch(()=>send(path,blob,token));
          parts[ext].push(result.etag);
          done+=blob.size;
          progress.value=Math.floor(99*done/total);
          status.textContent=t('جارٍ الرفع ','Uploading ')+progress.value+'%';
        }
      }
      const result=await send('/finish',JSON.stringify(parts),token);
      if(!result.id)throw Error();
      progress.value=100;
      status.textContent=t('تم الرفع. تواصل معنا على واتساب لمتابعة طلبك رقم ','Uploaded. Contact us on WhatsApp to follow up on request ')+result.id;
      follow.href=chat(t('مرحباً آرام، أكملت رفع ملفات ','Hello ARAM, I uploaded the files for ')+name+'\n'+t('رقم الطلب ','Request ')+result.id);
      follow.hidden=false;
      upload.hidden=true;
      follow.focus();
    } catch {
      status.textContent=t('تعذّر تأكيد الرفع. تأكد من الملف والاتصال وحاول مجدداً.','Could not confirm upload. Check your files and connection and try again.');
    } finally {
      busy=close.disabled=upload.disabled=false;
      controls(dialog).forEach(el=>el.disabled=el.closest('label')!.hidden);
    }
  };
}
