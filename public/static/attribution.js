// Groundwork marketing-site-only campaign attribution (January 2027).
// UTM labels contain no visitor identity. Third-party tags load only on the
// production hostname after an affirmative choice. Never send form fields.
(function () {
  'use strict'
  var KEYS = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','gw_referrer']
  var VALID = /^[A-Za-z0-9][A-Za-z0-9_.-]{0,99}$/
  var PREF = 'gw_measurement_preference_v1'
  var SESSION = 'gw_campaign_session_v1'
  var GA = 'G-N7VVXS0YVG'
  var PIXEL = '1229944243042356'
  function clean(value) { return typeof value === 'string' && VALID.test(value) ? value : '' }
  function parseCampaign(href, referrer) {
    var url = new URL(href), out = {}
    KEYS.forEach(function (key) { var v = clean(url.searchParams.get(key)); if (v) out[key] = v })
    if (!out.gw_referrer && referrer) {
      try { var host = new URL(referrer).hostname.toLowerCase()
        if (host !== url.hostname && host !== 'groundwork-crm.info' && host !== 'www.groundwork-crm.info') out.gw_referrer = clean(host)
      } catch (_) {}
    }
    if (!out.utm_source && out.gw_referrer) {
      var h = out.gw_referrer.toLowerCase()
      out.utm_source = /(^|\.)facebook\.com$/.test(h) || h === 'fb.com' ? 'facebook' : /(^|\.)instagram\.com$/.test(h) ? 'instagram' : 'referral'
      out.utm_medium = 'referral'
    }
    return out
  }
  function appendCampaign(href, base, campaign) {
    try {
      if (!href || href[0] === '#') return href
      var url = new URL(href, base), origin = new URL(base).origin
      if (url.origin !== origin || /^(\/api(?:\/|$)|\/login(?:\/|$)|\/app(?:\/|$)|\/workspace(?:\/|$)|\/static(?:\/|$))/.test(url.pathname)) return href
      if (KEYS.some(function(k){return k.indexOf('utm_') === 0 && url.searchParams.has(k)})) return href
      var changed=false
      KEYS.forEach(function (k) { if (clean(campaign[k]) && !url.searchParams.has(k)) {url.searchParams.set(k, campaign[k]);changed=true} })
      return changed ? url.pathname + url.search + url.hash : href
    } catch (_) { return href }
  }
  function isQA(a) { return a.utm_source === 'tracking_qa' || a.utm_medium === 'internal_test' }
  function safeVendorURL(href) {
    var url = new URL(href)
    // Do not load third-party tags on a URL that might hold secrets or PII.
    return Array.from(url.searchParams).every(function (pair) {
      return KEYS.indexOf(pair[0]) !== -1 && !!clean(pair[1]) ||
        pair[0] === 'fbclid' && /^[A-Za-z0-9_-]{1,250}$/.test(pair[1])
    }) && !url.hash
  }
  if (typeof module === 'object' && module.exports) {
    module.exports = { parseCampaign: parseCampaign, appendCampaign: appendCampaign, isQA: isQA, safeVendorURL: safeVendorURL }
    return
  }
  var production = location.hostname === 'groundwork-crm.info'
  var current = parseCampaign(location.href, document.referrer)
  var preference = null, vendorStarted = false
  try { preference = localStorage.getItem(PREF) } catch (_) {}
  if (preference === 'analytics' || preference === 'all') {
    try { var saved = JSON.parse(sessionStorage.getItem(SESSION) || '{}')
      if (!current.utm_source && saved && Date.now() - saved.at < 30 * 60 * 1000) current = Object.assign({}, saved.campaign, current)
    } catch (_) {}
  }
  function campaign() { return Object.assign({}, current) }
  function persist() {
    try {
      if (preference === 'analytics' || preference === 'all') sessionStorage.setItem(SESSION, JSON.stringify({ at:Date.now(), campaign:current }))
      else sessionStorage.removeItem(SESSION)
    } catch (_) {}
  }
  function addScript(src) { var s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s) }
  function prepareGA() {
    window.dataLayer = window.dataLayer || []
    window.gtag = function () { window.dataLayer.push(arguments) }
    window.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
    window.gtag('js',new Date())
    window.gtag('config',GA,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false})
    var pageUrl = new URL(location.pathname,location.origin)
    KEYS.filter(function(k){return k.indexOf('utm_') === 0}).forEach(function(k){if(current[k])pageUrl.searchParams.set(k,current[k])})
    var params = {page_location:pageUrl.href,page_referrer:current.gw_referrer ? 'https://' + current.gw_referrer : ''}
    ;[['utm_source','campaign_source'],['utm_medium','campaign_medium'],['utm_campaign','campaign_name'],['utm_content','campaign_content'],['utm_term','campaign_term']].forEach(function(pair){if(current[pair[0]])params[pair[1]]=current[pair[0]]})
    window.gtag('event','page_view',params)
    addScript('https://www.googletagmanager.com/gtag/js?id='+GA)
  }
  function prepareMeta() {
    if (window.fbq) return
    var fbq = window.fbq = function(){fbq.callMethod ? fbq.callMethod.apply(fbq,arguments) : fbq.queue.push(arguments)}
    window._fbq=fbq;fbq.push=fbq;fbq.loaded=true;fbq.version='2.0';fbq.queue=[]
    fbq('consent','grant');fbq('set','autoConfig',false,PIXEL);fbq('init',PIXEL);fbq('track','PageView')
    addScript('https://connect.facebook.net/en_US/fbevents.js')
  }
  function startVendors() {
    if (vendorStarted || !production || isQA(current) || !safeVendorURL(location.href) || (preference !== 'analytics' && preference !== 'all')) return
    vendorStarted=true
    prepareGA()
    if (preference === 'all') prepareMeta()
  }
  function recordConversion(type) {
    if (type !== 'access_request' && type !== 'demo_request') return
    if (!vendorStarted || !production || isQA(current)) return
    if (window.gtag && (preference === 'analytics' || preference === 'all')) window.gtag('event',type,{lead_type:type})
    if (window.fbq && preference === 'all') window.fbq('track','Lead',{content_name:type})
  }
  function decorate() {
    document.querySelectorAll('a[href]').forEach(function (a) {
      var href = a.getAttribute('href'), next = appendCampaign(href,location.href,current)
      if (next !== href) a.setAttribute('href',next)
    })
  }
  function choose(value) {
    var previous = preference
    preference = value
    try { localStorage.setItem(PREF,value) } catch (_) {}
    persist()
    if (window.gtag && value === 'none') window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
    if (window.fbq && value !== 'all') window.fbq('consent','revoke')
    var panel = document.getElementById('gw-measurement-panel')
    if (panel) panel.remove()
    // Reload when removing or changing a previously activated vendor so no
    // previously loaded library can continue collecting on this page.
    if (vendorStarted && previous !== value) { location.reload(); return }
    startVendors()
  }
  function showPreferences() {
    if (document.getElementById('gw-measurement-panel')) return
    var panel=document.createElement('section')
    panel.id='gw-measurement-panel';panel.setAttribute('aria-label','Website measurement preferences')
    panel.style.cssText='position:fixed;bottom:12px;left:12px;z-index:9000;width:min(390px,calc(100vw - 24px));max-height:55vh;overflow:auto;box-sizing:border-box;padding:16px;background:#fff;color:#153830;border:1px solid #cfd9d4;border-radius:12px;box-shadow:0 4px 24px #0002;font:14px/1.45 system-ui,sans-serif'
    var heading=document.createElement('strong');heading.textContent='Website measurement preferences';panel.appendChild(heading)
    var p=document.createElement('p');p.textContent='Optional analytics help us understand visits and successful requests. Advertising measurement additionally shares event activity with Meta. You can decline both and still use the site.';panel.appendChild(p)
    var wrap=document.createElement('div');wrap.style.cssText='display:flex;flex-wrap:wrap;gap:8px'
    ;[['Reject optional','none'],['Analytics only','analytics'],['Analytics + advertising','all']].forEach(function(pair){
      var b=document.createElement('button');b.type='button';b.textContent=pair[0];b.style.cssText='min-height:44px;padding:8px 12px;border:1px solid #153830;border-radius:6px;background:#fff;color:#153830;font:inherit;cursor:pointer';b.addEventListener('click',function(){choose(pair[1])});wrap.appendChild(b)
    });panel.appendChild(wrap)
    var link=document.createElement('a');link.href='/privacy';link.textContent='Privacy notice';link.style.cssText='display:inline-block;margin-top:10px;color:#153830;text-decoration:underline';panel.appendChild(link)
    document.body.appendChild(panel)
  }
  function init() {
    decorate();persist()
    document.querySelectorAll('[data-measurement-preferences]').forEach(function(b){b.addEventListener('click',showPreferences)})
    if (isQA(current)) return
    if (!production) return // preview: no third-party measurement or automatic prompt
    if (!['none','analytics','all'].includes(preference)) showPreferences()
    else startVendors()
  }
  window.GroundworkAttribution={campaign:campaign,recordConversion:recordConversion,showPreferences:showPreferences}
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init);else init()
})()
