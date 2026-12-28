/* ============================================================
   Groundwork funnel: attribution, consent-aware analytics and the
   Founding Customer application form (owner direction 2026-12-15).

   Privacy rules (tested in tests/site and scripts/qa):
   - Analytics events carry only an allow-listed set of non-personal
     parameters. Form values never reach analytics, URLs or the console.
   - GA4 and the Meta Pixel load only when an ID is configured on the
     server AND the visitor has chosen "Allow". Without an ID nothing
     loads and no banner is shown.
   - Attribution (UTM values, platform, landing path) stays in
     sessionStorage for this visit unless the visitor allows analytics,
     then it is kept in localStorage so first-touch survives visits.
   The server re-sanitises attribution (src/lib/founding/attribution.ts).
   ============================================================ */
(function () {
  'use strict'
  var SITE_HOST = 'groundwork-crm.info'
  var ATTR_KEY = 'gw_attr_v1'
  var CONSENT_KEY = 'gw_consent_v1'
  var APP_ID_KEY = 'gw_fa_id'

  var EVENTS = [
    'founding_page_view',
    'application_start',
    'application_submit',
    'demo_booking_click',
    'demo_booked',
    'qualified_lead',
    'demo_completed',
    'pilot_started',
    'customer_won',
  ]
  var PARAMS = ['page_path', 'source_platform', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_id']

  function config() {
    var m = document.querySelector('meta[name="gw-analytics"]')
    if (!m) return null
    try {
      var c = JSON.parse(m.getAttribute('content') || '{}')
      return c && (c.ga4 || c.metaPixel) ? c : null
    } catch (e) {
      return null
    }
  }
  var CONFIG = config()

  function safeGet(store, k) {
    try {
      return store.getItem(k)
    } catch (e) {
      return null
    }
  }
  function safeSet(store, k, v) {
    try {
      store.setItem(k, v)
    } catch (e) {}
  }
  function safeDel(store, k) {
    try {
      store.removeItem(k)
    } catch (e) {}
  }
  function consent() {
    return safeGet(window.localStorage, CONSENT_KEY) // 'granted' | 'denied' | null
  }

  // ---- Attribution --------------------------------------------------------
  var PII = /@|[?&=]|\(?\d{3}\)?[\s.\-]\d{3}[\s.\-]\d{4}/
  function clean(v, max) {
    if (typeof v !== 'string') return null
    var t = v.trim().toLowerCase().slice(0, max || 100)
    if (!t || PII.test(t)) return null
    t = t.replace(/[^a-z0-9 _.\-+/:|]/g, '').trim()
    return t || null
  }
  function platform(source, refHost) {
    var s = (source || refHost || '').toLowerCase()
    if (!s) return 'direct'
    if (/facebook|instagram|^fb$|^ig$|meta/.test(s)) return 'meta'
    if (/google|gclid|adwords/.test(s)) return 'google'
    if (/bing|microsoft/.test(s)) return 'microsoft'
    if (/linkedin/.test(s)) return 'linkedin'
    if (/youtube/.test(s)) return 'youtube'
    if (/^email$|newsletter|sendgrid|mailchimp/.test(s)) return 'email'
    if (refHost && !source) return 'referral'
    return 'other'
  }
  function readAttr() {
    var raw = safeGet(window.localStorage, ATTR_KEY) || safeGet(window.sessionStorage, ATTR_KEY)
    try {
      var a = raw ? JSON.parse(raw) : null
      return a && typeof a === 'object' ? { first: a.first || null, latest: a.latest || null } : { first: null, latest: null }
    } catch (e) {
      return { first: null, latest: null }
    }
  }
  function writeAttr(a) {
    var v = JSON.stringify(a)
    if (consent() === 'granted') safeSet(window.localStorage, ATTR_KEY, v)
    else safeSet(window.sessionStorage, ATTR_KEY, v)
  }
  function captureTouch() {
    var p = new URLSearchParams(window.location.search)
    var has = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id'].some(function (k) {
      return p.get(k)
    })
    var refHost = null
    try {
      refHost = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : null
    } catch (e) {
      refHost = null
    }
    if (refHost && (refHost === SITE_HOST || refHost.slice(-SITE_HOST.length - 1) === '.' + SITE_HOST || refHost === window.location.hostname)) refHost = null
    if (!has && !refHost) return
    var src = clean(p.get('utm_source'))
    var touch = {
      source: src || (refHost ? clean(refHost) : null),
      medium: clean(p.get('utm_medium')) || (refHost ? 'referral' : null),
      campaign: clean(p.get('utm_campaign')),
      content: clean(p.get('utm_content')),
      term: clean(p.get('utm_term')),
      campaign_id: clean(p.get('utm_id'), 60),
      source_platform: platform(src, refHost),
      landing_path: window.location.pathname.slice(0, 120),
      at: new Date().toISOString(),
    }
    var a = readAttr()
    writeAttr({ first: a.first || touch, latest: touch })
  }

  // ---- Event layer --------------------------------------------------------
  function track(name, params) {
    if (EVENTS.indexOf(name) < 0) return
    var a = readAttr()
    var t = a.latest || a.first || {}
    var base = {
      page_path: window.location.pathname,
      source_platform: t.source_platform,
      utm_source: t.source,
      utm_medium: t.medium,
      utm_campaign: t.campaign,
      utm_content: t.content,
      utm_id: t.campaign_id,
    }
    var p = {}
    PARAMS.forEach(function (k) {
      var v = (params && params[k] !== undefined ? params[k] : base[k])
      if (v !== null && v !== undefined && v !== '') p[k] = String(v).slice(0, 100)
    })
    // In-page record for QA and the privacy tests; never sent anywhere.
    window.gwEvents = window.gwEvents || []
    window.gwEvents.push({ event: name, params: p })
    if (!CONFIG || consent() !== 'granted') return
    if (CONFIG.ga4 && typeof window.gtag === 'function') window.gtag('event', name, p)
    if (CONFIG.metaPixel && typeof window.fbq === 'function') {
      var std = { application_submit: 'Lead', demo_booking_click: 'Schedule' }[name]
      if (std) window.fbq('track', std, { content_name: name })
      else window.fbq('trackCustom', name, p)
    }
  }
  window.gwTrack = track

  // ---- Analytics loaders (only after "Allow") ----------------------------
  var loaded = false
  function loadAnalytics() {
    if (loaded || !CONFIG || consent() !== 'granted') return
    loaded = true
    if (CONFIG.ga4) {
      window.dataLayer = window.dataLayer || []
      window.gtag = function () {
        window.dataLayer.push(arguments)
      }
      window.gtag('js', new Date())
      window.gtag('config', CONFIG.ga4, { allow_google_signals: false, allow_ad_personalization_signals: false })
      var g = document.createElement('script')
      g.async = true
      g.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(CONFIG.ga4)
      document.head.appendChild(g)
    }
    if (CONFIG.metaPixel) {
      var f = (window.fbq = function () {
        f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments)
      })
      if (!window._fbq) window._fbq = f
      f.push = f
      f.loaded = true
      f.version = '2.0'
      f.queue = []
      var s = document.createElement('script')
      s.async = true
      s.src = 'https://connect.facebook.net/en_US/fbevents.js'
      document.head.appendChild(s)
      window.fbq('init', CONFIG.metaPixel)
      window.fbq('track', 'PageView')
    }
  }

  function setConsent(v) {
    safeSet(window.localStorage, CONSENT_KEY, v)
    var a = readAttr()
    if (v === 'granted') {
      safeSet(window.localStorage, ATTR_KEY, JSON.stringify(a))
      safeDel(window.sessionStorage, ATTR_KEY)
      loadAnalytics()
    } else {
      safeSet(window.sessionStorage, ATTR_KEY, JSON.stringify(a))
      safeDel(window.localStorage, ATTR_KEY)
    }
  }

  function showBanner() {
    if (!CONFIG || document.querySelector('.gw-consent')) return
    var names = []
    if (CONFIG.ga4) names.push('Google Analytics')
    if (CONFIG.metaPixel) names.push('the Meta Pixel')
    var tools = names.join(' and ')
    var box = document.createElement('div')
    box.className = 'gw-consent'
    box.setAttribute('role', 'region')
    box.setAttribute('aria-label', 'Analytics choices')
    box.innerHTML =
      '<p style="margin:0">We’d like to use ' + tools + ' to measure which campaigns bring visitors here. ' +
      (names.length > 1 ? 'They only load' : 'It only loads') + ' if you allow ' + (names.length > 1 ? 'them' : 'it') + '. <a href="/privacy#analytics">Privacy notice</a>.</p>' +
      '<div class="gw-consent-actions"><button type="button" data-consent="granted">Allow analytics</button>' +
      '<button type="button" data-consent="denied">Decline</button></div>'
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-consent]')
      if (!b) return
      setConsent(b.getAttribute('data-consent'))
      box.remove()
    })
    document.body.appendChild(box)
  }

  function bindConsentControls() {
    document.querySelectorAll('[data-consent-open]').forEach(function (el) {
      if (!CONFIG) return
      el.hidden = false
      el.addEventListener('click', function () {
        showBanner()
      })
    })
  }

  // ---- Founding Customer form --------------------------------------------
  var EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/

  function uuid() {
    if (window.crypto && window.crypto.randomUUID) return window.crypto.randomUUID()
    var b = new Uint8Array(16)
    window.crypto.getRandomValues(b)
    b[6] = (b[6] & 0x0f) | 0x40
    b[8] = (b[8] & 0x3f) | 0x80
    var h = Array.prototype.map.call(b, function (x) { return ('0' + x.toString(16)).slice(-2) }).join('')
    return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20)
  }

  function bindFoundingForm() {
    var form = document.querySelector('[data-founding-form]')
    if (!form) return
    track('founding_page_view')
    var appId = safeGet(window.sessionStorage, APP_ID_KEY)
    if (!appId) {
      appId = uuid()
      safeSet(window.sessionStorage, APP_ID_KEY, appId)
    }
    form.querySelector('[name="applicationId"]').value = appId
    var startedAt = Date.now()
    var started = false
    form.addEventListener('focusin', function () {
      if (started) return
      started = true
      track('application_start')
    })

    var btn = form.querySelector('button[type="submit"]')
    var formError = form.querySelector('[data-form-error]')
    var done = document.querySelector('[data-founding-done]')

    function setError(field, msg) {
      var box = form.querySelector('[data-error-for="' + field + '"]')
      if (box) box.textContent = msg || ''
      var inputs = field === 'consent'
        ? form.querySelectorAll('[name="consentPrivacy"], [name="consentContact"]')
        : form.querySelectorAll('[name="' + field + '"]')
      inputs.forEach(function (i) {
        if (msg) i.setAttribute('aria-invalid', 'true')
        else i.removeAttribute('aria-invalid')
      })
    }
    function clearErrors() {
      form.querySelectorAll('[data-error-for]').forEach(function (b) {
        setError(b.getAttribute('data-error-for'), '')
      })
      formError.textContent = ''
    }
    function focusFirstError() {
      var first = form.querySelector('[aria-invalid="true"]')
      if (first) first.focus()
    }
    function collect() {
      var v = function (n) {
        var el = form.querySelector('[name="' + n + '"]')
        return el ? el.value : ''
      }
      return {
        applicationId: appId,
        startedAt: startedAt,
        website_url: v('website_url'),
        firstName: v('firstName'),
        lastName: v('lastName'),
        email: v('email'),
        phone: v('phone'),
        company: v('company'),
        website: v('website'),
        trade: v('trade'),
        serviceArea: v('serviceArea'),
        officeEmployees: v('officeEmployees'),
        fieldEmployees: v('fieldEmployees'),
        currentSoftware: v('currentSoftware'),
        problem: v('problem'),
        migrationData: Array.prototype.map.call(form.querySelectorAll('[name="migrationData"]:checked'), function (c) {
          return c.value
        }),
        timeframe: v('timeframe'),
        demoInterest: v('demoInterest'),
        consentPrivacy: form.querySelector('[name="consentPrivacy"]').checked,
        consentContact: form.querySelector('[name="consentContact"]').checked,
        attribution: readAttr(),
      }
    }
    var LABELS = {
      firstName: 'First name', lastName: 'Last name', email: 'Work email', phone: 'Phone', company: 'Company',
      trade: 'Trade or service category', serviceArea: 'Primary service area', officeEmployees: 'Office employee count',
      fieldEmployees: 'Field employee count', currentSoftware: 'Current CRM or software', problem: 'Most serious problem',
      timeframe: 'Launch timeframe', demoInterest: 'Demo interest',
    }
    function validate(d) {
      var errs = {}
      Object.keys(LABELS).forEach(function (k) {
        if (!String(d[k] || '').trim()) errs[k] = LABELS[k] + ' is required'
      })
      if (d.email && !errs.email && !EMAIL.test(d.email.trim())) errs.email = 'Enter a valid work email address'
      var digits = String(d.phone || '').replace(/\D/g, '')
      if (d.phone && !errs.phone && (digits.length < 7 || digits.length > 15)) errs.phone = 'Enter a valid phone number'
      if (!d.migrationData.length) errs.migrationData = 'Choose at least one option'
      if (!d.consentPrivacy) errs.consent = 'Please agree to the privacy notice to apply'
      else if (!d.consentContact) errs.consent = 'Please agree that we may contact you about your application'
      return errs
    }

    var sending = false
    form.addEventListener('submit', function (e) {
      e.preventDefault()
      if (sending) return
      clearErrors()
      var data = collect()
      var errs = validate(data)
      var keys = Object.keys(errs)
      if (keys.length) {
        keys.forEach(function (k) { setError(k, errs[k]) })
        formError.textContent = keys.length === 1 ? 'Please fix the highlighted field.' : 'Please fix the ' + keys.length + ' highlighted fields.'
        focusFirstError()
        return
      }
      sending = true
      btn.disabled = true
      var label = btn.innerHTML
      btn.textContent = 'Sending…'
      fetch('/api/founding-application', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
        .then(function (res) {
          return res.json().catch(function () { return {} }).then(function (j) { return { status: res.status, body: j } })
        })
        .then(function (r) {
          if (r.status === 200 && r.body.ok) {
            track('application_submit')
            safeDel(window.sessionStorage, APP_ID_KEY)
            form.hidden = true
            done.hidden = false
            done.querySelector('[data-founding-ref]').textContent = String(r.body.reference || '')
            done.focus()
            return
          }
          if (r.body && r.body.fields) {
            Object.keys(r.body.fields).forEach(function (k) {
              if (k === 'form') formError.textContent = r.body.fields[k]
              else setError(k, r.body.fields[k])
            })
          }
          formError.textContent = formError.textContent || (r.body && r.body.error) || 'Something went wrong. Please try again.'
          focusFirstError()
          throw new Error('rejected')
        })
        .catch(function (err) {
          if (!err || err.message !== 'rejected') {
            formError.textContent = 'We couldn’t reach the server. Check your connection and try again, or email contact@groundwork-crm.com.'
          }
          sending = false
          btn.disabled = false
          btn.innerHTML = label
        })
    })

    document.querySelectorAll('[data-demo-booking-link]').forEach(function (a) {
      a.addEventListener('click', function () { track('demo_booking_click') })
    })
  }

  captureTouch()
  if (CONFIG && consent() === 'granted') loadAnalytics()
  if (CONFIG && consent() === null) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showBanner)
    else showBanner()
  }
  function init() {
    bindConsentControls()
    bindFoundingForm()
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init)
  else init()
})()
