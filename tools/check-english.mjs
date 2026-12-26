// Run with Node 24+ from the repository root.
import { registerHooks } from 'node:module';
import assert from 'node:assert/strict';
registerHooks({
  resolve(specifier,context,next) {
    if(specifier==='three' || specifier.startsWith('three/')) {
      const path=specifier==='three'?'three.module.js':specifier.slice(6);
      return {shortCircuit:true,url:new URL('../web/vendor/three/'+path,import.meta.url).href};
    }
    return next(specifier,context);
  }
});
const {parse,format,looseCheck,take}=await import('../web/loose.js');
const {GEMS}=await import('../web/gems.js');
const {cutsFor}=await import('../web/stone.js');
const check=looseCheck();
assert.equal(check.pass,check.total);
let count=0;
for(const [key,g] of Object.entries(GEMS)){
  const cases=Object.keys(g.treats??{}).concat(null).map(treatment=>({treatment}));
  if(process.argv.includes('--all-cuts')) cases.push(...cutsFor(g).map(cut=>({cut})));
  for(const edits of cases){
    const line=format(take(key,edits,.37,7));
    const parsed=parse(line);
    assert.doesNotMatch(line,/\p{Script=Han}/u);
    assert.equal(parsed.key,key,line);
    if(edits.cut) assert.equal(parsed.cut,edits.cut,line);
    assert.equal(format(parsed),line);
    assert.deepEqual(parsed.skipped,[],line);
    assert.deepEqual(parsed.unusedCuts,[],line);
    count++;
  }
}
console.log(count,'English recipe checks and',check.pass,'legacy checks passed.');
