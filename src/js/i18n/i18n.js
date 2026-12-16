/** Thin adapter — Liquorland uses TxtService; this mirrors book i18n API. */
let _txt = null;
export function setTxtService(txt) { _txt = txt; }
export function t(key) { return _txt ? _txt.t(key) : key; }
