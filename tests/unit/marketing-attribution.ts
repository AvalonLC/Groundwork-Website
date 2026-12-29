import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { attributionLines } from '../../src/lib/marketing-attribution'
const js=readFileSync(new URL('../../public/static/attribution.js',import.meta.url),'utf8')
const sandbox:any={module:{exports:{}},URL}
runInNewContext(js,sandbox)
const {parseCampaign,appendCampaign,isQA,safeVendorURL}=sandbox.module.exports
const base='https://groundwork-crm.info/'
test('campaign persists across multi-page access journey without storage',()=>{
  const tagged=base+'?utm_source=facebook&utm_medium=organic_social&utm_campaign=groundwork_jan_2027&utm_content=jan01'
  const first=parseCampaign(tagged,'https://l.facebook.com/')
  const second=appendCampaign('/product',tagged,first)
  const recovered=parseCampaign(base.replace(/\/$/,'')+second,tagged)
  const signup=appendCampaign('/signup',base+'product',recovered)
  assert.match(signup,/utm_content=jan01/)
  assert.deepEqual(JSON.parse(JSON.stringify(recovered)),JSON.parse(JSON.stringify(first)))
  assert.match(attributionLines(recovered).join('\n'),/utm_source: facebook/)
})
test('UTMs do not leave marketing origin, overwrite an explicit campaign, or leak to login',()=>{
  const campaign={utm_source:'instagram',utm_content:'jan07'}
  for(const href of ['https://groundwork-crm.com/','/login','/api/test','mailto:someone@example.com','#main','/signup?utm_source=other']) assert.equal(appendCampaign(href,base,campaign),href)
  assert.equal(appendCampaign('/signup',base,{}),'/signup')
  assert.match(appendCampaign('/demo?plan=pro#form',base,campaign),/utm_source=instagram/)
})
test('source detection and safe labels reject PII and linebreak injection',()=>{
  assert.equal(parseCampaign(base,'https://l.instagram.com/redirect?private=x').utm_source,'instagram')
  assert.equal(parseCampaign(base+'?utm_source=hello%40example.com','').utm_source,undefined)
  assert.equal(parseCampaign(base+'?utm_content=foo%0Abar','').utm_content,undefined)
  assert.ok(!attributionLines({utm_source:'x\ny',email:'secret@example.com',gw_referrer:'https://somewhere/path'}).join(' ').includes('secret'))
  assert.match(attributionLines({}).join(' '),/direct or unknown/)
  assert.ok(!safeVendorURL(base+'?email=test@example.com'))
  assert.ok(safeVendorURL(base+'?utm_source=facebook&utm_content=jan01'))
  assert.ok(isQA({utm_source:'tracking_qa'}))
})
function browser(choice:string|null,host='groundwork-crm.info',query='?utm_source=facebook'){
  const scripts:string[]=[], buttons:any[]=[], nodes:any[]=[]
  const mk=(type:string):any=>({type,style:{},children:[],appendChild(x:any){this.children.push(x)},setAttribute(){},addEventListener(_name:string,fn:any){this.handler=fn},remove(){},set textContent(t:string){this.text=t},get textContent(){return this.text}})
  const doc:any={readyState:'complete',referrer:'',head:{appendChild(s:any){scripts.push(s.src)}},body:{appendChild(s:any){nodes.push(s)}},createElement(t:string){const n=mk(t);if(t==='button')buttons.push(n);return n},querySelectorAll(){return[]},getElementById(){return null}}
  const u=new URL('https://'+host+'/'+query), win:any={}
  const ctx:any={window:win,document:doc,location:u,URL,localStorage:{getItem:()=>choice,setItem:()=>{}},sessionStorage:{getItem:()=>null,setItem:()=>{},removeItem:()=>{}},console}
  runInNewContext(js,ctx)
  return {scripts,buttons,win,nodes}
}
test('no optional trackers until affirmative consent, and no QA or preview vendors',()=>{
  for (const b of [browser(null),browser('none'),browser('all','preview.pages.dev'),browser('all','groundwork-crm.info','?utm_source=tracking_qa'),browser('all','groundwork-crm.info','?email=private')]) assert.equal(b.scripts.length,0)
  const b=browser(null);assert.equal(b.nodes.length,1)
  assert.equal(b.buttons.length,3);b.buttons[1].handler();assert.equal(b.scripts.length,1)
})
test('analytics only loads GA, all loads GA and pixel; conversion sends no PII',()=>{
  const a=browser('analytics');assert.equal(a.scripts.length,1);assert.match(a.scripts[0],/G-N7VVXS0YVG/)
  const b=browser('all');assert.equal(b.scripts.length,2);assert.match(b.scripts[1],/connect.facebook.net/)
  const before=b.win.dataLayer.length;b.win.GroundworkAttribution.recordConversion('unknown');assert.equal(b.win.dataLayer.length,before)
  b.win.GroundworkAttribution.recordConversion('access_request')
  assert.equal(b.win.dataLayer.at(-1)[1],'access_request');assert.equal(b.win.fbq.queue.at(-1)[1],'Lead')
  assert.deepEqual(Object.keys(b.win.dataLayer.at(-1)[2]),['lead_type'])
})
