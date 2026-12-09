'use strict';
function divide(n,d){return d>0?n/d:null;}
function calculateMetrics(r){return {ctr:divide(r.clicks*100,r.impressions),conversionRate:divide(r.conversions*100,r.clicks),cpc:divide(r.spend,r.clicks),cpa:divide(r.spend,r.conversions),roas:divide(r.revenue,r.spend)};}
function aggregate(rows){const totals={impressions:0,clicks:0,conversions:0,spend:0,revenue:0};for(const r of rows)for(const k of Object.keys(totals))totals[k]+=r[k];return {...totals,...calculateMetrics(totals)};}
function channelTotals(rows){const channels=new Map();for(const r of rows){const key=r.channel.trim()||'Uncategorised';channels.set(key,(channels.get(key)||0)+r.conversions);}return [...channels].sort((a,b)=>b[1]-a[1]);}
if(typeof module!=='undefined')module.exports={calculateMetrics,aggregate,channelTotals};
