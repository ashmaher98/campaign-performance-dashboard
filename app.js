'use strict';
const byId = id => document.getElementById(id);
const num = value => { const n = Number(value); return Number.isFinite(n) && n >= 0 ? n : 0; };
const money = (n, currency) => new Intl.NumberFormat('en-AU',{style:'currency',currency,maximumFractionDigits:2}).format(n);
const integer = n => new Intl.NumberFormat('en-AU',{maximumFractionDigits:0}).format(n);
const pct = n => n === null ? '—' : n.toFixed(1)+'%';
const storage = {
  load(key, fallback) { try { const x = JSON.parse(localStorage.getItem(key)); return x && Array.isArray(x.rows) ? x : fallback; } catch { return fallback; } },
  save(key, data) { try { localStorage.setItem(key, JSON.stringify(data)); return true; } catch { return false; } }
};
function csvCell(value) { let s = String(value ?? ''); if (typeof value === 'string' && /^[\s]*[=+@-]/.test(s)) s = "'"+s; return '"'+s.replaceAll('"','""')+'"'; }
function downloadCsv(name, rows) { const blob = new Blob(['\uFEFF'+rows.map(row=>row.map(csvCell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}); const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000); }
function metric(parent, label, value, css='') { const card=document.createElement('div'); card.className='stat'; const l=document.createElement('span'); l.textContent=label; const v=document.createElement('strong'); v.className=css; v.textContent=value; card.append(l,v); parent.append(card); }
function bar(parent, label, value, max, display) { const row=document.createElement('div'); row.className='chart-row'; const name=document.createElement('span'); name.textContent=label; const track=document.createElement('div'); track.className='track'; const fill=document.createElement('div'); fill.className='bar'; fill.style.width=(max > 0 ? Math.max(0,Math.min(100,100*value/max)) : 0)+'%'; track.append(fill); const text=document.createElement('span'); text.textContent=display; row.append(name,track,text); parent.append(row); }
function fieldCell(row, name, type, value, onInput) { const td=document.createElement('td'); const input=document.createElement('input'); input.type=type; input.value=value; input.setAttribute('aria-label',name); if(type==='number'){input.min='0';input.step='any';input.inputMode='decimal';} input.addEventListener('input',()=>onInput(type==='number'?num(input.value):input.value)); td.append(input); row.append(td); return input; }
function textCell(row, value) { const td=document.createElement('td'); td.textContent=value; row.append(td); return td; }
function removeCell(row,onClick) { const td=document.createElement('td'); const b=document.createElement('button'); b.textContent='Remove'; b.addEventListener('click',onClick); td.append(b); row.append(td); }

const key='campaign-performance-dashboard-v1';
const blank=()=>({name:'New report',currency:'AUD',rows:[]});
const example=()=>({name:'Seasonal marketing report (demo)',currency:'AUD',rows:[
{campaign:'Launch awareness',channel:'Paid social',impressions:180000,clicks:3600,conversions:180,spend:4200,revenue:12600},
{campaign:'Shopping promotion',channel:'Search',impressions:32000,clicks:2100,conversions:160,spend:2100,revenue:11200},
{campaign:'Member offer',channel:'Email',impressions:22000,clicks:1800,conversions:240,spend:350,revenue:7200},
{campaign:'Weekend event',channel:'Display',impressions:95000,clicks:950,conversions:45,spend:1200,revenue:2250}]});
let state=storage.load(key,example()), filter='';
const m=n=>n===null?'—':money(n,state.currency), ratio=n=>n===null?'—':n.toFixed(2)+'×';
const visible=()=>state.rows.filter(r=>!filter||r.channel.trim()===filter);
function save(){byId('status').textContent=storage.save(key,state)?'Saved on this device.':'Browser storage unavailable; export to keep your changes.';}
function updateFilter(){const select=byId('filter');const channels=[...new Set(state.rows.map(r=>r.channel.trim()).filter(Boolean))].sort();if(filter&&!channels.includes(filter))filter='';select.replaceChildren(new Option('All channels',''),...channels.map(c=>new Option(c,c)));select.value=filter;}
function refresh(){const rows=visible(),t=aggregate(rows),stats=byId('stats');stats.replaceChildren();metric(stats,'Impressions',integer(t.impressions));metric(stats,'Clicks',integer(t.clicks));metric(stats,'Conversions',integer(t.conversions));metric(stats,'Spend',m(t.spend));metric(stats,'Revenue',m(t.revenue));metric(stats,'Click-through rate',pct(t.ctr));metric(stats,'Conversion rate',pct(t.conversionRate));metric(stats,'Cost per click',m(t.cpc));metric(stats,'Cost per acquisition',m(t.cpa));metric(stats,'Return on ad spend',ratio(t.roas));
const chart=byId('chart');chart.replaceChildren();const cats=channelTotals(rows),max=Math.max(0,...cats.map(x=>x[1]));if(!cats.length){chart.textContent='Add campaign data to view conversions.';}else for(const [label,val] of cats)bar(chart,label,val,max,integer(val));}
function render(){byId('name').value=state.name;byId('currency').value=state.currency;updateFilter();const body=byId('rows');body.replaceChildren();state.rows.forEach((r,i)=>{if(filter&&r.channel.trim()!==filter)return;const tr=document.createElement('tr');let cells;function update(){const k=calculateMetrics(r);cells[0].textContent=pct(k.ctr);cells[1].textContent=m(k.cpa);cells[2].textContent=ratio(k.roas);refresh();save();}
fieldCell(tr,'Campaign '+(i+1),'text',r.campaign,v=>{r.campaign=v;save();});const channelInput=fieldCell(tr,'Channel '+(i+1),'text',r.channel,v=>{r.channel=v;refresh();save();});channelInput.addEventListener('change',render);
for(const k of ['impressions','clicks','conversions','spend','revenue'])fieldCell(tr,k+' '+(i+1),'number',r[k],v=>{r[k]=v;update();});
const k=calculateMetrics(r);cells=[textCell(tr,pct(k.ctr)),textCell(tr,m(k.cpa)),textCell(tr,ratio(k.roas))];removeCell(tr,()=>{state.rows.splice(i,1);render();save();});body.append(tr);});refresh();}
byId('name').addEventListener('input',e=>{state.name=e.target.value;save();});byId('currency').addEventListener('change',e=>{state.currency=e.target.value;render();save();});byId('filter').addEventListener('change',e=>{filter=e.target.value;render();});
byId('add').addEventListener('click',()=>{state.rows.push({campaign:'',channel:filter,impressions:0,clicks:0,conversions:0,spend:0,revenue:0});render();save();byId('rows').lastElementChild.querySelector('input').focus();});
byId('sample').addEventListener('click',()=>{if(confirm('Replace your current report with fictional sample data?')){state=example();filter='';render();save();}});
byId('reset').addEventListener('click',()=>{if(confirm('Clear this report?')){state=blank();filter='';render();save();}});
byId('export').addEventListener('click',()=>downloadCsv('campaign-performance.csv',[['Report','Currency','Campaign','Channel','Impressions','Clicks','Conversions','Spend','Revenue','CTR (%)','Conversion rate (%)','CPC','CPA','ROAS'],...visible().map(r=>{const k=calculateMetrics(r);return [state.name,state.currency,r.campaign,r.channel,r.impressions,r.clicks,r.conversions,r.spend,r.revenue,k.ctr,k.conversionRate,k.cpc,k.cpa,k.roas];})]));
render();
