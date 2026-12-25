/* 靜態頁共用小程式：詢價碼（來源＋訪客碼，跟首頁同一組）、詢價事件、下載清單、列印 */
(function(){try{
var K={src:'hohe-src',vid:'hohe-vid'},q=new URLSearchParams(location.search),s=(q.get('s')||q.get('utm_source')||'').replace(/[^A-Za-z0-9]/g,'').toUpperCase().slice(0,8);
var src=localStorage.getItem(K.src)||'';if(!src){src=s||'WEB';localStorage.setItem(K.src,src);}
var vid=localStorage.getItem(K.vid)||'';if(!/^[2-9A-HJKMNP-Z]{4}$/.test(vid)){var A='23456789ABCDEFGHJKMNPQRSTUVWXYZ';vid='';for(var i=0;i<4;i++)vid+=A.charAt(Math.floor(Math.random()*A.length));localStorage.setItem(K.vid,vid);}
var code=src+'-'+vid,tail=encodeURIComponent('（詢價碼 '+code+'）'),pg=document.body.getAttribute('data-pg')||'hub';
document.querySelectorAll('a[data-ct]').forEach(function(a){var h=a.getAttribute('href');if(/^(https:\/\/line\.me|https:\/\/wa\.me|mailto:)/.test(h))a.setAttribute('href',h+tail);
a.addEventListener('click',function(){if(window.gtag)gtag('event','inquiry_send',{method:a.getAttribute('data-ct'),inquiry_code:code,items:pg==='product'?1:0,page:pg});});});
var t=document.querySelector('table.list'),b=document.getElementById('csv');
if(t&&b)b.addEventListener('click',function(){
var byName=t.getAttribute('data-list')==='n',key=t.getAttribute('data-key')||'',en=t.getAttribute('data-en')||'';
var tx=function(e){var v=e?e.textContent.trim():'';return v==='\u2014'?'':v;};
var esc=function(v){return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;};
var rows=[['品名 Name','English','車種/引擎 Engine','規格 Spec','品牌 Brand','年份 Year','料號 Part No.','庫存 Stock','網址 URL']];
for(var r=1;r<t.rows.length;r++){var tr=t.rows[r],c=tr.cells,a=c[0].querySelector('a'),e=c[0].querySelector('.en');
rows.push([byName?key:tx(a),byName?en:tx(e),byName?tx(a):(tr.getAttribute('data-e')||key),tx(c[1]),tx(c[2]),tx(c[3]),tx(c[4]),tx(c[5]),a?a.href:'']);}
var csv='\ufeff'+rows.map(function(x){return x.map(esc).join(',');}).join('\r\n'),l=document.createElement('a');
l.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));l.download=b.getAttribute('data-file')||'housaku.csv';document.body.appendChild(l);l.click();setTimeout(function(){URL.revokeObjectURL(l.href);l.remove();},500);
if(window.gtag)gtag('event','list_download',{list:l.download,inquiry_code:code});});
var p=document.getElementById('print');if(p)p.addEventListener('click',function(){window.print();});
}catch(e){}})();
