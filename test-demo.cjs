const fs=require('node:fs'), vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const canvas=new Proxy({}, {get(_o,p){return ['createLinearGradient','createRadialGradient'].includes(p)?()=>({addColorStop(){}}):()=>{}},set(){return true}});
const elements=new Map();
const $=s=>{if(!elements.has(s))elements.set(s,{innerHTML:'',textContent:'',value:'',focus(){},setAttribute(){},getContext:()=>canvas,addEventListener(){},width:840,height:440});return elements.get(s)};
const storage=new Map();
const context=vm.createContext({console,assert,performance,location:{hash:''},document:{body:{dataset:{}},querySelector:$,addEventListener(){}},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},window:{scrollTo(){},addEventListener(){},confirm(){return true}},cancelAnimationFrame(){},requestAnimationFrame(){return 1},setInterval(){}});
const checks=String.raw`
 assert.equal(($('#nav').innerHTML.match(/class="nav"/g)||[]).length,11);
 assert.equal(page,'welcome');
 assert.match($('#app').innerHTML,/Where would you like to go/);
 assert.equal(($('#app').innerHTML.match(/class="destination [a-z]+"/g)||[]).length,10);
 assert.equal(matchAudience('Take me to the driving schools and instructors'),'school');
 assert.equal(matchAudience('I need a practice test'),'learner');
 assert.equal(matchAudience('I am with probation'),'court');
 assert.equal(matchAudience('unrecognised destination'),undefined);
 for(const id of Object.keys(audience)){route('welcome');action('openAudience:'+id);assert.equal(page,id);assert.equal(state.prefs.audience,id)}
 route('welcome');assert.match($('#app').innerHTML,/Return to Platform Administration/);
 route('matrix');assert.ok(matrix.every(([n])=>productionNotes[n]));
 route('checkout');assert.match($('#app').innerHTML,/No money moves/);
 openCheckout('pass');action('createOrder');let payment=backend().orders[0];
 action('pay:declined');assert.equal(payment.status,'Declined');action('useOrder:'+payment.id);assert.equal(page,'checkout');
 action('createOrder');payment=backend().orders[0];action('pay:paid');action('pay:paid');
 assert.equal(payment.status,'Paid');assert.equal(payment.eventKeys.length,1);
 action('useOrder:'+payment.id);assert.equal(state.quiz.mode,'mock');submitQuiz();
 openCheckout('fleet',2);action('createOrder');const order=backend().orders[0];assert.equal(order.total,2000);
 action('pay:paid');action('useOrder:'+order.id);assert.equal(backend().profile,'fleet');
 $('#enrol-'+order.id).value='Example A';action('enrol:'+order.id);action('enrol:'+order.id);
 $('#enrol-'+order.id).value='Example B';action('enrol:'+order.id);
 $('#enrol-'+order.id).value='Example C';action('enrol:'+order.id);assert.equal(backend().enrolments.length,2);
 action('selectOrder:'+order.id);action('pay:refund');assert.equal(order.status,'Refunded');
 assert.ok(backend().enrolments.every(x=>x.status==='Revoked'));
 route('backend');action('demoConnection');action('demoJob');action('demoSync');assert.equal(backend().jobs[0].status,'Queued');
 action('demoConnection');action('demoSync');action('demoSync');assert.deepEqual(backend().jobs.map(x=>x.status).join(','),'Synced');
 console.log('Passed checkout decline/retry, duplicate event, course access, seat limits, refund and offline sync.');
 console.log('Passed welcome chooser, ten destinations, voice phrase matching, return shortcut and production coverage.');
 route('learner');action('quick');
 for(let n=0;n<10;n++){action('answer:'+qs[n][3]);action('check');action('next')}
 action('submit');assert.match($('#app').innerHTML,/10 \/ 10/);
 action('mock');action('next');submitQuiz();assert.match($('#app').innerHTML,/0 \/ 10/);
 route('fleet');$('#alias').value='Training driver';$('#course').value='route';action('assign:fleet');
 const a=state.assign.at(-1);action('assignment:'+a.id);
 drive.z=177.9;drive.speed=12;clock=1000;loop(1033);assert.equal(lastDrive.reason,'Crossing collision');
 action('repeat');drive.z=429.9;drive.speed=6;clock=1000;loop(1033);
 assert.equal(a.status,'Completed');
 route('court');$('#ref').value='DEMO-01';action('referral');const c=state.cases[0];
 action('case:'+c.id);drive.z=429.9;drive.speed=6;clock=1000;loop(1033);
 action('dispute:'+c.id);action('verify:'+c.id);assert.equal(c.status,'Verified');
 route('insurance');$('#camp').value='Demo';$('#module').value='phone';action('campaign:insurance');assert.equal(state.campaign.length,4);
 route('admin');$('#draft').value='Crossing';action('draft');action('approve:0');assert.equal(state.drafts[0].status,'Demo approved');
 action('faultNet');action('drive:route');assert.equal(page,'branch');
 route('admin');action('restore');route('matrix');assert.equal(matrix.length,30);
 for(const id of Object.keys(tabs)){route(id);assert.ok($('#app').innerHTML.length>200)}
 route('school');assert.match($('#app').innerHTML,/Demo learner A/);
 route('map');for(const region of ['north','west','south']){
  action('area:'+region);assert.match($('#app').innerHTML,/Load street map/);
  action('drive:route');assert.equal(drive.region,region);
  drive.z=areas[region].length-.1;drive.speed=6;clock=1000;loop(1033);
  assert.equal(lastDrive.reason,'Completed');assert.equal(lastDrive.region,region);route('map');
 }
 route('sandbox');action('resetClean');assert.equal(state.assign.length,0);assert.equal(state.cases.length,0);assert.equal(state.history.length,0);
 assert.equal(JSON.parse(localStorage.getItem(key)).seeded,false);
 action('resetDemo');assert.equal(state.assign.length,4);assert.equal(state.cases.length,3);
 state.theme='ocean';render();assert.equal(document.body.dataset.theme,'ocean');
 for(const id of ['showcase','clinic','readiness','impact','operations']){route(id);assert.ok($('#app').innerHTML.length>260)}
 route('test');action('mock');action('flagQ');assert.ok(state.quiz.flags[0]);action('jump:4');assert.equal(state.quiz.i,4);submitQuiz();
 route('readiness');action('retention:baseline');action('choose:0');assert.equal(state.prefs.retention[0].stage,'baseline');
 route('readiness');action('retention:followup');action('choose:1');assert.equal(state.prefs.retention[1].outcome,'Needs retry');
 route('operations');action('queue');action('drain');action('drain');assert.equal(state.prefs.ops.queued,false);
 action('pauseSim');action('drive:route');assert.equal(page,'branch');route('operations');action('resumeSim');
 route('clinic');action('labFinish:inspection');assert.match(state.prefs.labStatus,/Complete/);
 state.prefs.inspection=Object.fromEntries(labModules.inspection.items.map((_,i)=>['inspection:'+i,true]));action('labFinish:inspection');assert.equal(drive.id,'fleet');
 route('school');action('issueVoucher');const voucher=state.prefs.vouchers[0];route('readiness');
 $('#voucher').value=voucher.code;action('redeem');assert.ok(voucher.used);action('redeem');assert.match(state.prefs.voucherMessage,/already/);
 route('court');action('verify:LC-CASE-02');action('revoke:LC-CASE-02');assert.equal(state.cases.find(c=>c.id==='LC-CASE-02').status,'Review requested');
 route('visuals');assert.match($('#app').innerHTML,/data:image\/webp;base64,/);
 action('sceneAnswer:1');assert.equal(state.history[0].score,'Safer choice');
 action('scene:rain');action('sceneDrive');assert.equal(drive.region,'west');assert.equal(drive.weather,'rain');
 drive.speed=12;keys.ArrowDown=true;clock=1000;loop(1033);const wet=drive.speed;route('visuals');
 action('scene:night');action('sceneDrive');assert.equal(drive.weather,'night');assert.equal(drive.region,'south');
 drive.speed=12;keys.ArrowDown=true;clock=1000;loop(1033);assert.ok(wet>drive.speed);
 assert.ok(trafficAt({...drive,elapsed:12},areas.south)<areas.south.traffic);
 for(const [id,data] of Object.entries(routes)){
 assert.ok(data.coordinates.length>100&&data.streets.length>2);
 assert.ok(data.segment.length>4&&data.profile.length>=areas[id].length/10);
 assert.equal(JSON.stringify(routePointAt(data.segment,0)),JSON.stringify(data.segment[0]));
 assert.ok(routePointAt(data.segment,1).every((v,i)=>Math.abs(v-data.segment.at(-1)[i])<1e-8));
 assert.match(routeShape(data,true),/drivePin/);
}
assert.match(routes.north.streets.join(' '),/John Compton Highway/);
assert.match(routes.west.streets.join(' '),/Cul de Sac/);
assert.match(routes.south.streets.join(' '),/Cedar Heights/);
console.log('Passed three mapped route traces, training geometry and map position checks.');
console.log('Passed embedded visual, hazard decision, wet-road braking, night mode and moving traffic checks.');
 console.log('Passed showcase, mock flags, teaching lab, retention, voucher, court revocation and recovery checks.');
 console.log('Passed 11 navigation surfaces, guest quiz and mock, collision outcome, fleet completion, synthetic court verification, campaign, authoring, fallback and thirty-prompt coverage.');
`;
vm.runInContext(html.split('<script>')[1].split('</script>')[0]+checks,context);
