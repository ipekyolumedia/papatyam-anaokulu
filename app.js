const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
const TEL='905535314880';
const R=['#E3221C','#4F8A2B','#F2679A','#14246E','#1FA3E4','#2FA84A','#F59AC8','#7CC62B','#F7A81A','#6E2C9B'];
// Koyu yazı gereken açık renkler
const KOYU=new Set(['#F2679A','#1FA3E4','#F59AC8','#7CC62B','#F7A81A','#2FA84A']);
const NS='http://www.w3.org/2000/svg';
const az=matchMedia('(prefers-reduced-motion:reduce)').matches;
const yaprak=c=>`<ellipse class="dis" cy="-208" rx="51" ry="113" fill="#fff" stroke="#241238" stroke-width="5"/><ellipse class="ic" cy="-208" rx="35" ry="91" fill="${c}"/>`;

$$('[data-wa]').forEach(a=>a.href=`https://wa.me/${TEL}?text=`+encodeURIComponent('Merhaba, Papatyam Anaokulu ve Etüt Merkezi hakkında bilgi almak istiyorum.'));

/* menü */
const menu=$('#menu'),ac=$('#ac');
const mk=d=>{menu.classList.toggle('on',d);ac.setAttribute('aria-expanded',d)};
ac.onclick=()=>mk(!menu.classList.contains('on'));
menu.onclick=e=>e.target.closest('a')&&mk(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('on')){mk(false);ac.focus()}});

/* açık mı */
(()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Istanbul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const d=+p.hour*60+ +p.minute,hi=!['Sat','Sun'].includes(p.weekday),a=hi&&d>=420&&d<1110;
$('#durum').classList.toggle('acik',a);$('#durum span').textContent=a?'Şu an açık, 18:30\'a kadar':'Şu an kapalı. Hafta içi 07:00–18:30'})();

/* papatya */
const Y=[['İngilizce','Okulun iki dilli (bilingual) İngilizce programı.'],['Değerler eğitimi','Yerli Malı Haftası\'nda ihtiyaçla isteğin farkını, tutumlu olmayı konuştular.'],['Kodlama','İki aşamalı kodlama eğitimi.'],['Akıl ve zekâ oyunları','Oynayarak düşünmek, deneyip yeniden denemek.'],['Sanat ve drama','Boyamak, kesip yapıştırmak, canlandırmak.'],['Satranç','Sırasını beklemek ve bir hamle sonrasını düşünmek.'],['Jimnastik','Hareket ve denge için jimnastik dersi.'],['Fen ve doğa','Bakmak, dokunmak ve “neden?” diye sormak.'],['Türkçe dil etkinlikleri','Dinlemek, anlatmak, yeni kelimeler bulmak.'],['Bahçe','Bahçede ahşap ekim yatakları var. Toprağa dokunmak için uzağa gitmek gerekmiyor.']];
const don=$('#don'),cicek=$('#cicek');let aci=0,sec=0;
Y.forEach(([a],i)=>{const g=document.createElementNS(NS,'g');g.setAttribute('class','yp');g.setAttribute('transform',`rotate(${i*36})`);g.setAttribute('role','button');g.setAttribute('tabindex','0');g.setAttribute('aria-label',a);g.innerHTML=`<g class="ac" style="--i:${i}">${yaprak(R[i])}</g>`;
g.onclick=()=>yp(i);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();yp(i)}};don.append(g)});
function yp(i){sec=i;let d=(-i*36-aci)%360;if(d>180)d-=360;if(d<-180)d+=360;aci+=d;don.style.transform=`rotate(${aci}deg)`;
$$('.yp').forEach((g,j)=>g.setAttribute('aria-pressed',j===i));$('#goz').textContent=Y[i][0];const p=$('#fal');p.innerHTML='<b></b>';p.firstChild.textContent=Y[i][0];p.append(Y[i][1])}
yp(0);setTimeout(()=>cicek.classList.add('acti'),80);
$('#sonra').onclick=()=>yp((sec+1)%10);

/* boy cetveli */
const GR=[2,3,4,5,6].map(n=>({t:'Anaokulu',n,e:n+' yaş'})).concat([1,2,3,4,5].map(n=>({t:'Etüt',n,e:n+'. sınıf'})));
const SORU=[
 ['Alışma günlerinde yanında kalabilir miyim?','Öğle uykusu ve tuvalet alışkanlığı nasıl destekleniyor?','Gün içinde bana nasıl haber veriyorsunuz?'],
 ['Sınıfta kaç çocuk, kaç yetişkin var?','İngilizce gün içinde nasıl yer alıyor?','Yemek menüsünü önceden görebilir miyim?'],
 ['Birinci sınıfa hazırlık nasıl ilerliyor?','Kodlama ve satranç haftada kaç kez?','Gelişim takibini bizimle nasıl paylaşıyorsunuz?'],
 ['Okuldan etüde nasıl geliyor, servis hangi okullara gidiyor?','Ödevler etütte bitiyor mu?','Yarıyıl ve yaz tatilinde etüt açık mı?'],
 ['Proje ödevlerine nasıl destek oluyorsunuz?','Etüt grubunda kaç öğrenci var?','Sınav haftalarında düzen değişiyor mu?']];
const cet=$('#cetvel');let ys=2;
GR.forEach((g,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.setAttribute('aria-label',`${g.e}, ${g.t}`);b.style.cssText=`--i:${i};--c:${R[i]};--y:${KOYU.has(R[i])?'#241238':'#fff'}`;b.innerHTML=`<i></i>${g.n}`;b.onclick=()=>yas(i);cet.append(b)});
cet.onkeydown=e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(!d)return;e.preventDefault();yas((ys+d+10)%10);cet.children[ys].focus()};
function yas(i){ys=i;const g=GR[i],an=g.t==='Anaokulu';[...cet.children].forEach((b,j)=>{b.setAttribute('aria-checked',j===i);b.tabIndex=j===i?0:-1});
$('#y-b').textContent=`${g.e} · ${an?'anaokulu':'etüt merkezi'}`;
$('#y-a').textContent=an?'Anaokulunun 2–6 yaş için duyurduğu başlıklar:':'Okul çıkışında ödevin, projenin ve yemeğin yeri belli. 1–5. sınıf etüdünde:';
$('#y-l').innerHTML=(an?['İki dilli İngilizce','Değerler eğitimi','2 aşamalı kodlama','Akıl ve zekâ oyunları','Sanat ve drama','Bireysel gelişim takibi']:['Ödev takibi','Proje takibi','Yemek','Servis']).map(x=>`<li>${x}</li>`).join('');
$('#y-k').textContent=`${g.e} için ön kayıt`;
$('#y-s').innerHTML=SORU[an?(g.n<3?0:g.n<5?1:2):(g.n<4?3:4)].map(x=>`<li>${x}</li>`).join('')}
yas(2);
$('#y-k').onclick=()=>{const g=GR[ys];$(`[name=tur][value="${g.t}"]`).checked=true;gruplar(g.e);git(0,false)};

/* saatler */
const s1=$('#s1'),s2=$('#s2'),hh=m=>String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
function saat(e){let a=+s1.value,b=+s2.value;if(b-a<60){if(e&&e.target===s2){a=Math.max(420,b-60);if(b-a<60)b=a+60}else{b=Math.min(1110,a+60);if(b-a<60)a=b-60}s1.value=a;s2.value=b}
$('#o1').textContent=hh(a);$('#o2').textContent=hh(b);const o=x=>(x-420)/690,p=x=>{const t=Math.PI*(1-o(x));return`translate(${280+250*Math.cos(t)} ${290-250*Math.sin(t)})`};
$('#gun').setAttribute('transform',p(a));$('#cik').setAttribute('transform',p(b));const y=$('#yay');y.setAttribute('stroke-dasharray',`0 ${o(a)*100} ${(o(b)-o(a))*100} 200`);
const f=b-a,s=f/60|0,d=f%60;$('#sonuc').textContent=`Günde ${s} saat${d?' '+d+' dakika':''}. ${b===1110?'Tam kapanış saatinde alıyorsunuz.':`Kapanışa ${(1110-b)>=60?((1110-b)/60|0)+' saat ':''}${(1110-b)%60?(1110-b)%60+' dakika ':''}payınız kalıyor.`}`}
s1.oninput=s2.oninput=saat;saat();
let saatler='';
$('#s-k').onclick=()=>{saatler=`${hh(+s1.value)}–${hh(+s2.value)}`;$('#saatk').hidden=false;$('#saatt').textContent=saatler;$('#kayit').scrollIntoView()};
$('#saats').onclick=()=>{saatler='';$('#saatk').hidden=true};

/* galeri */
const by=$('#buyuk'),fo=$$('#gal button');let fi=0;
const goster=i=>{fi=(i+fo.length)%fo.length;const b=fo[fi],im=$('img',by);im.src=b.dataset.b;im.alt=$('img',b).alt;$('p',by).textContent=`${$('span',b).textContent} (${fi+1}/${fo.length})`};
fo.forEach((b,i)=>b.onclick=()=>{goster(i);by.showModal()});
by.onclick=e=>{const b=e.target.closest('[data-y]');if(b)goster(fi+ +b.dataset.y);else if(e.target===by)by.close()};
by.onkeydown=e=>{if(e.key==='ArrowRight')goster(fi+1);if(e.key==='ArrowLeft')goster(fi-1)};
$$('[data-k]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
let tx=0;by.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});by.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)goster(fi+(d<0?1:-1))});

/* yorumlar */
const ray=$('#ray');
$$('li',ray).forEach((l,i)=>l.insertAdjacentHTML('afterbegin',`<svg viewBox="-335 -335 670 670" aria-hidden="true">${R.map((c,j)=>`<g transform="rotate(${j*36})"><ellipse cy="-208" rx="46" ry="113" fill="${R[(i*3)%10]}"/></g>`).join('')}<circle r="80" fill="#FFD426"/></svg>`));
const kay=y=>ray.scrollBy({left:y*(ray.children[1].offsetLeft-ray.children[0].offsetLeft),behavior:az?'auto':'smooth'});
$('#yo').onclick=()=>kay(-1);$('#ys').onclick=()=>kay(1);
const uc=()=>{$('#yo').disabled=ray.scrollLeft<8;$('#ys').disabled=ray.scrollLeft>ray.scrollWidth-ray.clientWidth-8};ray.addEventListener('scroll',uc,{passive:true});addEventListener('resize',uc);uc();

/* ön kayıt */
const f=$('#f'),fs=$$('fieldset',f),v=n=>(f.elements[n]?.value||'').trim();let ad=0;
$('#ilerle').innerHTML=R.map((c,i)=>`<g transform="rotate(${i*36})">${yaprak('#fff')}</g>`).join('')+'<circle r="92" fill="#FFD426" stroke="#241238" stroke-width="5"/>';
function gruplar(s){const t=v('tur')||'Anaokulu';$('#g-et').textContent=t==='Etüt'?'Sınıfı':'Yaşı';$('#grup').innerHTML=GR.filter(g=>g.t===t).map(g=>`<label><input type="radio" name="grup" value="${g.e}"${g.e===s?' checked':''}><span>${g.e}</span></label>`).join('')}
gruplar();
{const n=new Date(),y=n.getFullYear(),ay=n.getMonth(),A=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];const l=['En kısa sürede'];for(let i=1;i<4;i++){const d=new Date(y,ay+i,1);l.push(`${A[d.getMonth()]} ${d.getFullYear()}`)}const e=ay>=8?y+1:y;l.push(`Yaz dönemi ${ay>=7?y+1:y}`,`Eylül ${e}`,'Henüz karar vermedim');$('#donem').innerHTML='<option value="">Seçin</option>'+[...new Set(l)].map(x=>`<option>${x}</option>`).join('');
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;$('#zgun').min=iso(new Date(y,ay,n.getDate()+1));$('#zgun').max=iso(new Date(y,ay+6,n.getDate()));
let o='<option value="">Seçin</option>';for(let m=540;m<=1050;m+=30)o+=`<option>${hh(m)}</option>`;$('#zsaat').innerHTML=o}
f.onchange=e=>{const n=e.target.name;if(n==='tur')gruplar();if(n==='servis')$('#mahk').hidden=v('servis')==='Gerek yok';hata(n,'');if(n==='saglik'&&!v('saglik'))hata('sriza','')};
$('#saglik').oninput=()=>{const d=!!v('saglik');$('#srk').hidden=!d;if(!d)$('#sriza').checked=false};
function hata(n,m){const e=$(`[data-e="${n}"]`,f);if(!e)return;e.textContent=m;e.id='e-'+n;const a=f.elements[n],l=a instanceof RadioNodeList?[...a]:a?[a]:[];l.forEach(x=>{if(m){x.setAttribute('aria-invalid','true');x.setAttribute('aria-describedby','e-'+n)}else{x.removeAttribute('aria-invalid');x.removeAttribute('aria-describedby')}})}
const tn=()=>{let t=v('tel').replace(/\D/g,'');if(t.startsWith('0090'))t=t.slice(4);else if(t.startsWith('90')&&t.length===12)t=t.slice(2);return t.replace(/^0/,'')};
const KUR=[
 ()=>[['tur',!v('tur')&&'Kayıt türünü seçin.'],['grup',!v('grup')&&'Yaş ya da sınıf seçin.']],
 ()=>[['donem',!v('donem')&&'Başlangıç dönemini seçin.'],['gun',!v('gun')&&'Gün düzenini seçin.'],['servis',!v('servis')&&'Servis tercihinizi seçin.']],
 ()=>[['veli',v('veli').length<3&&'Adınızı ve soyadınızı yazın.'],['tel',!/^[2-5]\d{9}$/.test(tn())&&'Telefonu 05xx xxx xx xx biçiminde yazın.'],['sriza',v('saglik')&&!$('#sriza').checked&&'Sağlık notunu göndermek için onay verin ya da notu silin.']],
 ()=>{const z=$('#zgun'),d=v('zgun')&&new Date(v('zgun')+'T12:00'),g=d&&d.getDay();return[['zgun',!d?'Bir gün seçin.':(v('zgun')<z.min||v('zgun')>z.max)?'Yarından başlayarak altı ay içinde bir gün seçin.':(g===0||g===6)&&'Okul hafta sonu kapalı. Hafta içi bir gün seçin.'],['zsaat',!v('zsaat')&&'Bir saat seçin.']]},
 ()=>[['kv',!$('#kv').checked&&'Göndermeden önce aydınlatma metnini okuduğunuzu işaretleyin.']]];
function dogru(i){let ilk;KUR[i]().forEach(([n,m])=>{hata(n,m||'');if(m&&!ilk)ilk=n});if(ilk){const a=f.elements[ilk];(a instanceof RadioNodeList?a[0]:a).focus();return false}return true}
function satir(){const d=v('zgun')?new Date(v('zgun')+'T12:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric',weekday:'long'}):'';const t=tn();
return[['Kayıt türü',v('tur')],[v('tur')==='Etüt'?'Sınıf':'Yaş',v('grup')],['Başlangıç',v('donem')],['Gün düzeni',v('gun')],['Saatler',saatler],['Servis',v('servis')+(v('servis')!=='Gerek yok'&&v('mah')?`, ${v('mah')}`:'')],['Veli',v('veli')],['Telefon',`0${t.slice(0,3)} ${t.slice(3,6)} ${t.slice(6,8)} ${t.slice(8)}`],['Çocuğun adı',v('cocuk')],['Sağlık notu',$('#sriza').checked?v('saglik'):''],['Ziyaret',`${d}, ${v('zsaat')}`],['Not',v('not')]].filter(x=>x[1])}
const mesaj=()=>'Merhaba, Papatyam için ön kayıt talebim:\n\n'+satir().map(([a,b])=>`${a}: ${b}`).join('\n')+(v('saglik')&&$('#sriza').checked?'\n\nSağlık notunun iletilmesine açık rıza veriyorum.':'')+'\n\nUygunluğu bildirir misiniz?';
function git(i,odak=true){ad=i;fs.forEach((x,j)=>x.hidden=j!==i);$('#adim').textContent=`Adım ${i+1} / 5`;$('#geri').hidden=!i;$('#ileri').hidden=i===4;
$$('#ilerle .ic').forEach((e,j)=>e.style.fill=j<(i+1)*2?R[j]:'#fff');
if(i===4){const o=$('#oz');o.replaceChildren(...satir().map(([a,b])=>{const d=document.createElement('div'),t=document.createElement('dt'),c=document.createElement('dd');t.textContent=a;c.textContent=b;d.append(t,c);return d}));const m=encodeURIComponent(mesaj());$('#g-wa').href=`https://wa.me/${TEL}?text=${m}`;$('#g-sms').href=`sms:+${TEL}?&body=${m}`}
if(odak){$('legend',fs[i]).focus({preventScroll:true});const y=f.getBoundingClientRect().top;if(y<70||y>innerHeight*.5)scrollBy({top:y-96,behavior:az?'auto':'smooth'})}}
f.onsubmit=e=>{e.preventDefault();if(ad<4&&dogru(ad))git(ad+1)};
$('#geri').onclick=()=>git(ad-1);
const kapi=e=>{if(!dogru(4)){e.preventDefault();return false}return true};
$('#g-wa').onclick=$('#g-sms').onclick=kapi;
$('#g-kop').onclick=async e=>{if(!kapi(e))return;const d=$('#g-d');try{await navigator.clipboard.writeText(mesaj());d.textContent='Mesaj kopyalandı. 0553 531 48 80 numarasına yapıştırıp gönderebilirsiniz.'}catch{d.textContent='Kopyalanamadı. WhatsApp ya da SMS ile gönderin.'}};
$('#kvac').onclick=e=>{e.preventDefault();$('#kvkk').showModal()};
git(0,false);

/* harita */
$('#h-ac').onclick=()=>{const i=document.createElement('iframe');i.title='Papatyam Anaokulu ve Etüt Merkezi haritası';i.src='https://maps.google.com/maps?q='+encodeURIComponent('Özel Papatyam Anaokulu ve Etüt Merkezi, Ahmet Şefik Kolaylı Cd. No:35-a, Keçiören')+'&hl=tr&z=17&output=embed';$('#har').replaceChildren(i)};
