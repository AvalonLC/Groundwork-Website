// Marketing-site campaign labels only; never accept full referrer URLs or PII.
export const ATTRIBUTION_KEYS = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','gw_referrer'] as const
const LABEL = /^[A-Za-z0-9][A-Za-z0-9_.-]{0,99}$/
export function attributionLines(data: Record<string, unknown>): string[] {
  const values = ATTRIBUTION_KEYS.flatMap(key => {
    const v = data[key]
    return typeof v === 'string' && LABEL.test(v) ? [key + ': ' + v] : []
  })
  return ['', 'Marketing attribution (campaign labels only):', ...(values.length ? values : ['source: direct or unknown'])]
}
