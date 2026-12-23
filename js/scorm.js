/* SCORM-1.2-Anbindung; ohne LMS wird lokal im Browser gespeichert. */
const LMS = (() => {
  let api = null, on = false, done = false; const t0 = Date.now();
  function find(w) {
    try { for (let i = 0; i < 12 && w; i++) { if (w.API) return w.API; if (w.parent === w) break; w = w.parent; } } catch (e) {}
    return null;
  }
  const call = (f, ...a) => { try { return api[f](...a); } catch (e) { return ''; } };
  const set = (k, v) => on && !done && call('LMSSetValue', k, String(v));
  const KEY = 'ph11-sa-vorbereitung';
  return {
    init() {
      api = find(window); try { if (!api && window.opener) api = find(window.opener); } catch (e) {}
      if (api) on = String(call('LMSInitialize', '')) === 'true';
      if (on) {
        const s = call('LMSGetValue', 'cmi.core.lesson_status');
        if (!s || s === 'not attempted' || s === 'unknown') { set('cmi.core.lesson_status', 'incomplete'); call('LMSCommit', ''); }
      }
      window.addEventListener('pagehide', () => this.finish());
      window.addEventListener('beforeunload', () => this.finish());
      return on;
    },
    get online() { return on; },
    load() {
      let s = '';
      if (on) s = call('LMSGetValue', 'cmi.suspend_data');
      else try { s = localStorage.getItem(KEY) || ''; } catch (e) {}
      try { return JSON.parse(s) || {}; } catch (e) { return {}; }
    },
    save(state, score, complete, objectives) {
      const s = JSON.stringify(state);
      if (!on) { try { localStorage.setItem(KEY, s); } catch (e) {} return; }
      set('cmi.suspend_data', s);
      set('cmi.core.score.min', 0); set('cmi.core.score.max', 100); set('cmi.core.score.raw', score);
      if (complete) set('cmi.core.lesson_status', 'completed');
      objectives.forEach((o, i) => {
        set(`cmi.objectives.${i}.id`, o.id);
        set(`cmi.objectives.${i}.score.min`, 0); set(`cmi.objectives.${i}.score.max`, 100);
        set(`cmi.objectives.${i}.score.raw`, o.p);
        set(`cmi.objectives.${i}.status`, o.p >= 100 ? 'completed' : o.p > 0 ? 'incomplete' : 'not attempted');
      });
      call('LMSCommit', '');
    },
    finish() {
      if (!on || done) return;
      const s = Math.floor((Date.now() - t0) / 1000), z = n => String(n).padStart(2, '0');
      set('cmi.core.session_time', `${String(Math.floor(s / 3600)).padStart(4, '0')}:${z(Math.floor(s / 60) % 60)}:${z(s % 60)}`);
      set('cmi.core.exit', 'suspend');
      call('LMSCommit', ''); call('LMSFinish', ''); done = true;
    }
  };
})();
