const fs = require('fs');
const vm = require('vm');
const html=fs.readFileSync(__dirname+'/public/index.html','utf8');
const js=html.split('<script>')[1].split('</script>')[0];
const elements={test:{hidden:true, innerHTML:'',scrollIntoView(){}},gallery:{innerHTML:''}};
const ctx={document:{getElementById:id=>elements[id]},window:{print(){}},console};
vm.createContext(ctx);
vm.runInContext(js,ctx,{timeout:15000});
if((elements.gallery.innerHTML.match(/<article/g)||[]).length!==12)throw Error('Gallery not rendered');
vm.runInContext('start()',ctx);
if(!elements.test.innerHTML.includes('1 из 24'))throw Error('Start screen missing');
for(let step=0;step<24;step++){
 vm.runInContext('choose(pairs[step][0])',ctx);
}
if(!elements.test.innerHTML.includes('Уточнение результата'))throw Error('Clarifying stage missing');
for(let role=0;role<4;role++)vm.runInContext('pick('+role+',answers['+(role*6)+'])',ctx);
if(!elements.test.innerHTML.includes('Твоя карта архетипов'))throw Error('Results page missing');
if((elements.test.innerHTML.match(/<article/g)||[]).length!==4)throw Error('4 result cards missing');
console.log('PASS: gallery 12, start, 24 questions, 4 clarifications, 4 result cards');
