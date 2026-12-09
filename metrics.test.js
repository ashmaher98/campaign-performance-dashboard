const test=require('node:test');const assert=require('node:assert/strict');const {calculateMetrics,aggregate,channelTotals}=require('./metrics.js');
test('known performance metrics',()=>assert.deepEqual(calculateMetrics({impressions:1000,clicks:100,conversions:20,spend:50,revenue:200}),{ctr:10,conversionRate:20,cpc:0.5,cpa:2.5,roas:4}));
test('zero denominator returns null',()=>assert.deepEqual(calculateMetrics({impressions:0,clicks:0,conversions:0,spend:0,revenue:0}),{ctr:null,conversionRate:null,cpc:null,cpa:null,roas:null}));
test('weighted CTR is calculated from total counts',()=>{const t=aggregate([{impressions:100,clicks:20,conversions:10,spend:20,revenue:40},{impressions:900,clicks:30,conversions:3,spend:80,revenue:100}]);assert.equal(t.ctr,5);assert.equal(t.roas,1.4);});
test('conversion totals by channel',()=>assert.deepEqual(channelTotals([{channel:'Email',conversions:4},{channel:' Email ',conversions:7},{channel:'',conversions:1}]),[['Email',11],['Uncategorised',1]]));
