// ==UserScript==
// @name         Spont Auto Clicker
// @namespace    spont.autoclicker
// @version      1.6.04
// @description  Çok noktalı, profilli otomatik tıklayıcı. Yüzen düğme + mobil uyumlu panel.
// @match        *://*/*
// @noframes
// @run-at       document-idle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// ==/UserScript==

(function () {
  'use strict';
  if (window.top !== window.self) return;
  if (document.getElementById('spont-ac-host')) return;

  const VERSION = '1.6.04';

  // =====================================================================
  //  METİNLER
  // =====================================================================
  const TEXT = {
    'Türkçe': {
      title: 'Click Control.', subtitle: 'Koordinatlarını yönet. Tıklamalarını kontrol et.',
      click_tab: 'Tıklayıcı', settings_tab: 'Ayarlar',
      profile: 'Profil', new_profile: 'Yeni', delete_profile: 'Sil', import: 'İçe Aktar', export: 'Dışa Aktar',
      points: 'Tıklama Noktaları', group: 'Grup', all_groups: 'Tüm gruplar', add_group: '＋ Grup',
      capture: '＋ Konum Yakala', manual: '＋ Manuel Nokta',
      cycles: 'Tur sayısı (0 = sınırsız)', start: '▶ BAŞLAT', stop: '■ DURDUR',
      ready: '● HAZIR', running: '● ÇALIŞIYOR', status: 'Mevcut Durum', ready_status: 'Hazır',
      saved: 'Ayarlar otomatik kaydedilir.', stats: 'İstatistikler', total: 'Toplam tıklama',
      cycles_done: 'Tamamlanan tur', elapsed: 'Süre',
      schedule: 'Zamanlanmış Kontrol', schedule_start: 'Belirlenen saatte başlat', schedule_stop: 'Belirlenen saatte durdur',
      schedule_note: 'Zamanlama, bu sayfa açıkken çalışır.',
      lang_system: 'Dil ve Dokunma', language: 'Dil', touch: 'Dokunma olaylarını da üret (mobil siteler için)',
      keep_awake: 'Çalışırken ekranı açık tut', bg_warn: 'Sekme arka plandaydı: tıklamalar yavaşlamış veya durmuş olabilir.',
      hotkeys: 'Kısayollar (klavye)', start_key: 'Başlat', stop_key: 'Durdur', apply: 'Kısayolları Uygula',
      hotkey_note: 'Örn: <f6>, <ctrl>+<alt>+s. Telefonda ekran düğmelerini kullan.',
      footer: 'Panel düğmesini sürükleyerek taşıyabilirsin.',
      pick_hint: 'Sayfada eklemek istediğin noktaya dokun.', pick_cancel: 'İptal',
      capture_hint: 'Sayfaya dokunarak nokta ekle.',
      no_points: 'Henüz nokta yok. “Konum Yakala” ile ekle.',
      profile_exists: 'Bu profil zaten var.', confirm_delete: 'Bu profili silmek istediğine emin misin?',
      min_one: 'En az bir profil bulunmalı.', new_profile_title: 'Yeni Profil', new_profile_msg: 'Profil adı:',
      import_title: 'Profil adı', import_msg: 'İçe aktarılan profilin adı:', group_title: 'Grup Ekle', group_msg: 'Grup adı:',
      ok: 'Tamam', cancel: 'İptal', import_err: 'İçe aktarma hatası: ', export_err: 'Dışa aktarma hatası: ',
      hk_ok: 'Kısayollar güncellendi.', hk_bad: 'Kısayollar uygulanamadı. Biçim: <f6>, <ctrl>+<alt>+s',
      hk_same: 'Başlatma ve durdurma kısayolları farklı ve boş olmayan değerler olmalı.',
      in_progress: 'Tıklama işlemi devam ediyor...', stopping: 'Durduruluyor...', stopped: 'İşlem durduruldu.',
      done: 'Tüm turlar tamamlandı.', error: 'Hata: ',
      cycle_status: (c, i, n) => `Tur ${c} • Nokta ${i}/${n}`,
      point_picked: (x, y) => `Konum eklendi: X=${x}, Y=${y}`,
      started: (n) => `Başladı • ${n} aktif nokta`,
      row: (n, why) => `Satır ${n}: ${why}`,
      out: 'Koordinatlar görünür sayfa alanının dışında.', bad_num: 'Geçersiz sayı.',
      delay_err: 'Bekleme süresi 1-60000 ms arasında olmalı.', hold_err: 'Basılı tutma süresi 1-60000 ms arasında olmalı.',
      t_type: 'Tür', t_delay: 'Bekleme (ms)', t_hold: 'Basılı (ms)', t_group: 'Grup', t_target: 'Hedef',
      t_selector: 'CSS seçici', t_active: 'Aktif', target_coords: 'Koordinat', target_element: 'Element (seçici)',
      types: { left: 'Sol', right: 'Sağ', middle: 'Orta', double: 'Çift', hold: 'Basılı tut' }, delete_point: 'Sil',
    },
    English: {
      title: 'Click Control.', subtitle: 'Manage your coordinates. Control every click.',
      click_tab: 'Clicker', settings_tab: 'Settings',
      profile: 'Profile', new_profile: 'New', delete_profile: 'Delete', import: 'Import', export: 'Export',
      points: 'Clicking Points', group: 'Group', all_groups: 'All groups', add_group: '＋ Group',
      capture: '＋ Capture Position', manual: '＋ Manual Point',
      cycles: 'Cycle count (0 = infinite)', start: '▶ START', stop: '■ STOP',
      ready: '● READY', running: '● RUNNING', status: 'Current Status', ready_status: 'Ready',
      saved: 'Settings are saved automatically.', stats: 'Statistics', total: 'Total clicks',
      cycles_done: 'Completed cycles', elapsed: 'Run time',
      schedule: 'Scheduled Control', schedule_start: 'Start at selected time', schedule_stop: 'Stop at selected time',
      schedule_note: 'Scheduling works while this page is open.',
      lang_system: 'Language & Touch', language: 'Language', touch: 'Also fire touch events (for mobile sites)',
      keep_awake: 'Keep screen on while running', bg_warn: 'The tab was in the background: clicking may have slowed down or paused.',
      hotkeys: 'Shortcuts (keyboard)', start_key: 'Start', stop_key: 'Stop', apply: 'Apply Shortcuts',
      hotkey_note: 'E.g. <f6>, <ctrl>+<alt>+s. On a phone use the on-screen buttons.',
      footer: 'Drag the panel button to move it.',
      pick_hint: 'Tap the spot on the page you want to add.', pick_cancel: 'Cancel',
      capture_hint: 'Tap the page to add a point.',
      no_points: 'No points yet. Add one with “Capture Position”.',
      profile_exists: 'This profile already exists.', confirm_delete: 'Are you sure you want to delete this profile?',
      min_one: 'At least one profile is required.', new_profile_title: 'New Profile', new_profile_msg: 'Profile name:',
      import_title: 'Profile name', import_msg: 'Name of the imported profile:', group_title: 'Add Group', group_msg: 'Group name:',
      ok: 'OK', cancel: 'Cancel', import_err: 'Import error: ', export_err: 'Export error: ',
      hk_ok: 'Shortcuts updated.', hk_bad: 'Could not apply shortcuts. Format: <f6>, <ctrl>+<alt>+s',
      hk_same: 'Start and stop shortcuts must be different, non-empty values.',
      in_progress: 'Clicking in progress...', stopping: 'Stopping...', stopped: 'Stopped.',
      done: 'All cycles completed.', error: 'Error: ',
      cycle_status: (c, i, n) => `Cycle ${c} • Point ${i}/${n}`,
      point_picked: (x, y) => `Position captured: X=${x}, Y=${y}`,
      started: (n) => `Started • ${n} active points`,
      row: (n, why) => `Row ${n}: ${why}`,
      out: 'Coordinates are outside the visible page area.', bad_num: 'Invalid number.',
      delay_err: 'Delay must be between 1 and 60000 ms.', hold_err: 'Hold time must be between 1 and 60000 ms.',
      t_type: 'Type', t_delay: 'Delay (ms)', t_hold: 'Hold (ms)', t_group: 'Group', t_target: 'Target',
      t_selector: 'CSS selector', t_active: 'Active', target_coords: 'Coordinates', target_element: 'Element (selector)',
      types: { left: 'Left', right: 'Right', middle: 'Middle', double: 'Double', hold: 'Hold' }, delete_point: 'Remove',
    },
  };

  // =====================================================================
  //  AYARLAR (SettingsManager / normalized_settings)
  // =====================================================================
  const newProfile = () => ({ points: [], cycles: 0, groups: ['Default'] });
  const HAS_TOUCH = 'ontouchstart' in window || (navigator.maxTouchPoints || 0) > 0;

  function normPoint(raw) {
    return {
      x: Number(raw.x) || 0, y: Number(raw.y) || 0,
      type: raw.type || raw.button || 'left',
      delay: Number(raw.delay ?? 500) || 500,
      group: raw.group || 'Default',
      enabled: raw.enabled !== false,
      hold_ms: Number(raw.hold_ms ?? 500) || 500,
      target: raw.target === 'element' ? 'element' : 'coords',
      selector: raw.selector || '',
    };
  }

  function normalize(raw) {
    const data = {
      version: VERSION, current_profile: 'Default', profiles: { Default: newProfile() },
      language: 'Türkçe', hotkeys: { start: '<f6>', stop: '<f7>' }, touch_events: HAS_TOUCH, keep_awake: true,
      pos: null, ...(raw && typeof raw === 'object' ? raw : {}),
    };
    const clean = {};
    for (const [name, prof] of Object.entries(data.profiles || {})) {
      if (!name.trim() || !prof || typeof prof !== 'object') continue;
      const item = { ...newProfile(), ...prof };
      if (!Array.isArray(item.points)) item.points = [];
      if (!Array.isArray(item.groups)) item.groups = ['Default'];
      if (!item.groups.includes('Default')) item.groups.unshift('Default');
      clean[name] = item;
    }
    if (!Object.keys(clean).length) clean.Default = newProfile();
    data.profiles = clean;
    if (!clean[data.current_profile]) data.current_profile = Object.keys(clean)[0];
    if (!data.hotkeys || typeof data.hotkeys !== 'object') data.hotkeys = {};
    data.hotkeys.start = data.hotkeys.start || '<f6>';
    data.hotkeys.stop = data.hotkeys.stop || '<f7>';
    if (!TEXT[data.language]) data.language = 'Türkçe';
    return data;
  }

  function loadSettings() {
    try {
      const raw = GM_getValue('settings', '');
      return normalize(raw ? JSON.parse(raw) : null);
    } catch (_) { return normalize(null); }
  }
  let S = loadSettings();
  const save = () => { try { GM_setValue('settings', JSON.stringify(S)); } catch (_) {} };
  const profile = () => S.profiles[S.current_profile];
  const t = (k, ...a) => {
    const v = (TEXT[S.language] || TEXT['Türkçe'])[k];
    return typeof v === 'function' ? v(...a) : v;
  };
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // =====================================================================
  //  ARAYÜZ İSKELETİ (Shadow DOM — sitenin CSS'inden etkilenmez)
  // =====================================================================
  const host = document.createElement('div');
  host.id = 'spont-ac-host';
  host.style.cssText = 'all:initial;position:fixed;inset:0;z-index:2147483647;pointer-events:none;';
  const root = host.attachShadow({ mode: 'open' });

  root.innerHTML = `
<style>
  :host { all: initial; }
  * { box-sizing:border-box; -webkit-tap-highlight-color:transparent; }
  .ui { font:14px/1.4 'Segoe UI',system-ui,-apple-system,Roboto,sans-serif; color:#E8ECF2; }
  [hidden] { display:none !important; }
  #bubble { position:absolute; width:54px; height:54px; border-radius:50%; background:#171C24; border:2px solid #E7BE58;
    color:#E7BE58; font-size:26px; display:flex; align-items:center; justify-content:center; pointer-events:auto;
    box-shadow:0 4px 16px rgba(0,0,0,.45); touch-action:none; user-select:none; -webkit-user-select:none; -webkit-touch-callout:none; cursor:pointer; }
  #bubble.running { background:#713B43; border-color:#FF9DA9; color:#FFE9EB; }
  #panel { position:absolute; left:50%; bottom:var(--bot,8px); transform:translateX(-50%); width:min(96vw,440px); max-height:calc(var(--vvh,100vh) - 16px);
    overflow:hidden; display:flex; flex-direction:column; background:#171C24; border:1px solid #303B49; border-radius:14px;
    box-shadow:0 10px 40px rgba(0,0,0,.6); pointer-events:auto; }
  .head { display:flex; justify-content:space-between; align-items:flex-start; gap:8px; padding:12px 12px 6px; }
  .eyebrow { color:#E7BE58; font-size:9px; font-weight:800; letter-spacing:1.5px; }
  h1 { margin:0; font-size:22px; font-weight:800; color:#F4F6F9; }
  .hint { color:#9BA7B7; font-size:12px; margin:2px 0 0; }
  .badge { color:#E7BE58; background:#393321; border:1px solid #65552D; border-radius:7px; padding:6px 9px; font-weight:700; font-size:11px; white-space:nowrap; }
  .badge.running { color:#9CC7FF; background:#263D57; border-color:#3F70A8; }
  .close { background:#303C4B; color:#E8EDF4; border:1px solid #435267; border-radius:8px; width:44px; height:40px; font-size:16px; cursor:pointer; }
  .tabs { display:flex; gap:4px; padding:0 12px; }
  .tab { flex:1; background:#222B37; color:#AAB5C3; border:1px solid #303B49; border-bottom:2px solid transparent; border-radius:8px 8px 0 0; padding:13px 6px; font:700 13px inherit; touch-action:manipulation; cursor:pointer; }
  .tab.active { background:#2B3542; color:#F2D98F; border-color:#46566A; border-bottom-color:#E7BE58; }
  .body { overflow-y:auto; padding:10px 12px 12px; border-top:1px solid #303B49; background:#1B232D; -webkit-overflow-scrolling:touch; overscroll-behavior:contain; }
  .pane { display:none; flex-direction:column; gap:10px; } .pane.active { display:flex; }
  .card { background:#202834; border:1px solid #303B49; border-radius:11px; padding:10px; display:flex; flex-direction:column; gap:8px; min-width:0; margin:0; }
  fieldset.card legend { color:#E7BE58; font-weight:700; padding:0 6px; }
  .row { display:flex; gap:6px; align-items:center; } .row.wrap { flex-wrap:wrap; } .between { justify-content:space-between; }
  .grow { flex:1; min-width:0; }
  .section-title { font-size:15px; font-weight:800; color:#F0F3F7; }
  .ft { color:#AAB5C3; font-size:11px; font-weight:700; }
  .count { color:#F2D98F; background:#3A3425; border:1px solid #66552D; border-radius:6px; padding:4px 8px; font-weight:700; font-size:11px; }
  .status-title { color:#E7BE58; font-size:15px; font-weight:700; }
  input, select { background:#171F29; color:#EDF1F6; border:1px solid #3A4859; border-radius:8px; padding:10px 9px; font:inherit; font-size:16px; min-width:0; width:100%; min-height:46px; touch-action:manipulation; }
  input[type=checkbox] { width:26px; height:26px; min-height:0; padding:0; accent-color:#3478D4; flex:none; }
  .row > select { width:auto; } .num { width:110px !important; }
  .chk { display:flex; align-items:center; gap:8px; color:#D8DEE7; }
  .btn { background:#303C4B; color:#E8EDF4; border:1px solid #435267; border-radius:8px; padding:10px 12px; min-height:46px; font:700 14px inherit; cursor:pointer; touch-action:manipulation; }
  .btn.secondary { background:#29496D; color:#EAF3FF; border-color:#3F70A8; }
  .btn.danger { background:#472D35; color:#F5C9D0; border-color:#75434F; }
  .btn.primary { background:#E7BE58; color:#242321; border-color:#F0D17E; font-weight:900; min-height:50px; }
  .btn.stop { background:#713B43; color:#FFE9EB; border-color:#A65C65; min-height:50px; }
  .btn:disabled { background:#252D38; color:#687586; border-color:#303B49; }
  .full { width:100%; }
  #points { display:flex; flex-direction:column; gap:8px; }
  .pt { background:#19212B; border:1px solid #354252; border-radius:8px; padding:8px; } .pt.off { opacity:.55; }
  .pt-head { display:flex; align-items:center; gap:8px; margin-bottom:6px; } .pt-n { color:#E7BE58; font-weight:800; } .sp { flex:1; }
  .icon { background:#472D35; color:#F5C9D0; border:1px solid #75434F; border-radius:8px; min-width:44px; height:44px; font-size:14px; touch-action:manipulation; cursor:pointer; }
  .pt-grid { display:grid; grid-template-columns:1fr 1fr; gap:6px; }
  .pt-grid label { display:flex; flex-direction:column; gap:2px; color:#AAB5C3; font-size:10px; font-weight:700; text-transform:uppercase; }
  .pt-grid .wide { grid-column:1 / -1; }
  .empty { color:#9BA7B7; text-align:center; padding:14px 6px; border:1px dashed #303B49; border-radius:8px; }
  .stats { display:grid; grid-template-columns:repeat(3,1fr); gap:6px; } .stat { color:#E7BE58; font-size:20px; font-weight:900; }
  .foot { text-align:center; color:#748194; font-size:11px; padding-top:4px; }
  #pickbar { position:absolute; top:10px; left:50%; transform:translateX(-50%); width:min(94vw,420px); background:#202834; border:1px solid #E7BE58;
    border-radius:12px; padding:10px 12px; display:flex; gap:10px; align-items:center; pointer-events:auto; box-shadow:0 6px 24px rgba(0,0,0,.5); }
  #toast { position:absolute; left:50%; top:70px; transform:translate(-50%,-8px); max-width:min(92vw,400px); background:#202834; border:1px solid #E7BE58;
    border-radius:10px; padding:10px 14px; font-weight:600; opacity:0; transition:all .2s; pointer-events:none; text-align:center; }
  #toast.show { opacity:1; transform:translate(-50%,0); } #toast.err { background:#472D35; border-color:#A65C65; color:#FFE9EB; }
  #runbar { position:absolute; left:50%; bottom:var(--bot,12px); transform:translateX(-50%); width:min(94vw,440px); display:flex; gap:8px; align-items:center;
    background:#202834; border:2px solid #A65C65; border-radius:14px; padding:8px; pointer-events:auto; box-shadow:0 8px 30px rgba(0,0,0,.6); }
  #runbar .btn.stop { min-height:58px; min-width:132px; font-size:17px; font-weight:900; }
  #runbar .info { flex:1; min-width:0; font-size:12px; color:#C7D0DC; } #runbar .info b { color:#E7BE58; display:block; font-size:13px; }
  #modal { position:absolute; inset:0; background:rgba(0,0,0,.6); display:flex; align-items:center; justify-content:center; pointer-events:auto; }
  .dlg { background:#202834; border:1px solid #303B49; border-radius:12px; padding:14px; width:min(90vw,340px); display:flex; flex-direction:column; gap:8px; }
  .dlg h3 { margin:0; color:#E7BE58; }
</style>
<div class="ui">
  <div id="bubble" role="button" aria-label="Spont Auto Clicker">◎</div>

  <div id="panel" hidden>
    <div class="head">
      <div>
        <div class="eyebrow">SPONT AUTO CLICKER • VERSION ${VERSION}</div>
        <h1 data-i18n="title"></h1>
        <p class="hint" data-i18n="subtitle"></p>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">
        <button class="close" data-act="close">✕</button>
        <span id="badge" class="badge"></span>
      </div>
    </div>
    <nav class="tabs">
      <button class="tab active" data-tab="click" data-i18n="click_tab"></button>
      <button class="tab" data-tab="settings" data-i18n="settings_tab"></button>
    </nav>
    <div class="body">
      <section id="tab-click" class="pane active">
        <div class="card">
          <div class="row"><span class="ft" data-i18n="profile"></span><select id="profile" class="grow"></select></div>
          <div class="row wrap">
            <button class="btn secondary grow" data-act="newProfile" data-i18n="new_profile"></button>
            <button class="btn danger grow" data-act="delProfile" data-i18n="delete_profile"></button>
            <button class="btn secondary grow" data-act="import" data-i18n="import"></button>
            <button class="btn secondary grow" data-act="export" data-i18n="export"></button>
            <input id="importFile" type="file" accept=".json,application/json" hidden>
          </div>
        </div>
        <div class="card">
          <div class="row between"><div class="section-title" data-i18n="points"></div><span id="count" class="count">0 POINTS</span></div>
          <div class="row"><span class="ft" data-i18n="group"></span><select id="groupFilter" class="grow"></select>
            <button class="btn secondary" data-act="addGroup" data-i18n="add_group"></button></div>
          <div id="points"></div>
          <div class="row wrap">
            <button class="btn secondary grow" data-act="pick" data-i18n="capture"></button>
            <button class="btn secondary grow" data-act="manual" data-i18n="manual"></button>
          </div>
          <p id="hint" class="hint"></p>
        </div>
        <div class="card">
          <div class="row"><span class="ft grow" data-i18n="cycles"></span><input id="cycles" class="num" type="number" min="0" max="1000000" inputmode="numeric"></div>
          <div class="row">
            <button id="startBtn" class="btn primary grow" data-act="start" data-i18n="start"></button>
            <button id="stopBtn" class="btn stop grow" data-act="stop" data-i18n="stop" disabled></button>
          </div>
        </div>
        <div class="card">
          <div class="ft" data-i18n="status"></div>
          <div id="status" class="status-title"></div>
          <div id="detail" class="hint"></div>
        </div>
      </section>

      <section id="tab-settings" class="pane">
        <fieldset class="card"><legend data-i18n="stats"></legend>
          <div class="stats">
            <div><div class="ft" data-i18n="total"></div><div id="sTotal" class="stat">0</div></div>
            <div><div class="ft" data-i18n="cycles_done"></div><div id="sCycles" class="stat">0</div></div>
            <div><div class="ft" data-i18n="elapsed"></div><div id="sElapsed" class="stat">00:00</div></div>
          </div>
        </fieldset>
        <fieldset class="card"><legend data-i18n="schedule"></legend>
          <label class="chk"><input id="schStartOn" type="checkbox"><span data-i18n="schedule_start"></span></label>
          <input id="schStart" type="datetime-local" step="1">
          <label class="chk"><input id="schStopOn" type="checkbox"><span data-i18n="schedule_stop"></span></label>
          <input id="schStop" type="datetime-local" step="1">
          <p class="hint" data-i18n="schedule_note"></p>
        </fieldset>
        <fieldset class="card"><legend data-i18n="lang_system"></legend>
          <div class="row"><span class="ft grow" data-i18n="language"></span><select id="language"><option>Türkçe</option><option>English</option></select></div>
          <label class="chk"><input id="touchOn" type="checkbox"><span data-i18n="touch"></span></label>
          <label class="chk"><input id="awakeOn" type="checkbox"><span data-i18n="keep_awake"></span></label>
        </fieldset>
        <fieldset class="card"><legend data-i18n="hotkeys"></legend>
          <div class="row"><span class="ft grow" data-i18n="start_key"></span><input id="hkStart" type="text" style="width:150px" autocapitalize="off"></div>
          <div class="row"><span class="ft grow" data-i18n="stop_key"></span><input id="hkStop" type="text" style="width:150px" autocapitalize="off"></div>
          <button class="btn secondary full" data-act="applyHk" data-i18n="apply"></button>
          <p class="hint" data-i18n="hotkey_note"></p>
        </fieldset>
        <div class="foot" data-i18n="footer"></div>
      </section>
    </div>
  </div>

  <div id="pickbar" hidden>
    <span class="grow" id="pickText"></span>
    <button class="btn danger" data-act="pickCancel"></button>
  </div>
  <div id="runbar" hidden>
    <button id="runStop" class="btn stop" data-act="stop" data-i18n="stop"></button>
    <div class="info"><b id="runInfo"></b><span id="runSub"></span></div>
    <button class="btn secondary" data-act="open" aria-label="Panel">☰</button>
  </div>
  <div id="toast"></div>
  <div id="modal" hidden>
    <form class="dlg" id="dlgForm">
      <h3 id="dlgTitle"></h3><div id="dlgMsg" class="hint"></div>
      <input id="dlgInput" type="text" autocomplete="off">
      <div class="row"><button type="submit" class="btn primary grow" id="dlgOk"></button><button type="button" class="btn secondary grow" id="dlgCancel"></button></div>
    </form>
  </div>
</div>`;

  const $ = (s) => root.querySelector(s);
  document.documentElement.appendChild(host);

  // =====================================================================
  //  BİLDİRİM & DİYALOG
  // =====================================================================
  let toastTimer;
  function toast(msg, kind) {
    const el = $('#toast');
    el.textContent = msg;
    el.className = 'show' + (kind === 'err' ? ' err' : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (el.className = ''), 3000);
  }

  function dialog({ title, msg, def = '', confirmOnly = false }) {
    return new Promise((resolve) => {
      $('#dlgTitle').textContent = title;
      $('#dlgMsg').textContent = msg || '';
      const inp = $('#dlgInput');
      inp.hidden = confirmOnly;
      inp.value = def;
      $('#dlgOk').textContent = t('ok');
      $('#dlgCancel').textContent = t('cancel');
      const modal = $('#modal');
      const form = $('#dlgForm');
      const done = (v) => { modal.hidden = true; form.onsubmit = null; $('#dlgCancel').onclick = null; resolve(v); };
      form.onsubmit = (e) => { e.preventDefault(); done(confirmOnly ? true : inp.value.trim()); };
      $('#dlgCancel').onclick = () => done(null);
      modal.hidden = false;
      if (!confirmOnly) setTimeout(() => { inp.focus(); inp.select(); }, 50);
    });
  }

  // =====================================================================
  //  OLAY ÜRETİMİ (pyautogui yerine DOM olayları)
  // =====================================================================
  const BUTTONS = { 0: 1, 1: 4, 2: 2 };
  const evOpts = (x, y, button, buttons, detail) => ({
    bubbles: true, cancelable: true, composed: true,
    clientX: x, clientY: y, screenX: x, screenY: y, button, buttons, detail,
  });
  function fire(el, type, opts) {
    try {
      if (type.startsWith('pointer') && typeof PointerEvent === 'function') {
        el.dispatchEvent(new PointerEvent(type, { ...opts, pointerId: 1, pointerType: 'mouse', isPrimary: true }));
      } else {
        el.dispatchEvent(new MouseEvent(type, opts));
      }
    } catch (_) {}
  }
  function fireTouch(el, type, x, y) {
    try {
      const touch = new Touch({ identifier: 1, target: el, clientX: x, clientY: y, screenX: x, screenY: y, pageX: x + scrollX, pageY: y + scrollY });
      const live = type === 'touchend' ? [] : [touch];
      el.dispatchEvent(new TouchEvent(type, {
        bubbles: true, cancelable: true, composed: true,
        touches: live, targetTouches: live, changedTouches: [touch],
      }));
    } catch (_) { /* Touch API yoksa sessizce geç */ }
  }
  const useTouch = () => S.touch_events && typeof Touch === 'function' && typeof TouchEvent === 'function';

  function down(el, x, y, b, d) {
    const o = evOpts(x, y, b, BUTTONS[b], d);
    fire(el, 'pointerdown', o);
    if (b === 0 && useTouch()) fireTouch(el, 'touchstart', x, y);
    fire(el, 'mousedown', o);
    if (b === 0 && typeof el.focus === 'function') { try { el.focus({ preventScroll: true }); } catch (_) {} }
  }
  function up(el, x, y, b, d) {
    const o = evOpts(x, y, b, 0, d);
    fire(el, 'pointerup', o);
    if (b === 0 && useTouch()) fireTouch(el, 'touchend', x, y);
    fire(el, 'mouseup', o);
  }
  function finish(el, x, y, b, d) {
    const o = evOpts(x, y, b, 0, d);
    fire(el, b === 0 ? 'click' : b === 1 ? 'auxclick' : 'contextmenu', o);
  }
  const clickOnce = (el, x, y, b, d = 1) => { down(el, x, y, b, d); up(el, x, y, b, d); finish(el, x, y, b, d); };

  function deepElementFromPoint(x, y) {
    const prev = host.style.visibility;
    host.style.visibility = 'hidden'; // kendi panelimize tıklamayalım
    let el;
    try {
      el = document.elementFromPoint(x, y);
      while (el && el.shadowRoot) {
        const inner = el.shadowRoot.elementFromPoint(x, y);
        if (!inner || inner === el) break;
        el = inner;
      }
    } finally { host.style.visibility = prev; }
    return el || document.documentElement;
  }

  let lastRipple = 0;
  function ripple(x, y) {
    const now = performance.now();
    if (now - lastRipple < 90) return;
    lastRipple = now;
    const d = document.createElement('div');
    d.style.cssText = `all:initial;position:fixed;left:${x - 9}px;top:${y - 9}px;width:18px;height:18px;border-radius:50%;` +
      'border:2px solid #E7BE58;background:rgba(231,190,88,.35);pointer-events:none;z-index:2147483646;box-sizing:border-box';
    document.documentElement.appendChild(d);
    try {
      d.animate([{ transform: 'scale(.6)', opacity: 1 }, { transform: 'scale(2.2)', opacity: 0 }], { duration: 450, easing: 'ease-out' })
        .onfinish = () => d.remove();
    } catch (_) { setTimeout(() => d.remove(), 450); }
  }

  // =====================================================================
  //  ÇALIŞTIRMA (ClickWorker)
  // =====================================================================
  let run = null;

  function wait(r, ms) {
    return new Promise((resolve) => {
      if (r.stopped) return resolve(true);
      const tm = setTimeout(() => { r.wake = null; resolve(r.stopped); }, Math.max(0, ms));
      r.wake = () => { clearTimeout(tm); r.wake = null; resolve(true); };
    });
  }

  async function perform(r, p) {
    let el = null, x = p.x, y = p.y;
    if (p.selector) {
      try { el = document.querySelector(p.selector); } catch (_) {}
      if (el) { const rc = el.getBoundingClientRect(); x = rc.left + rc.width / 2; y = rc.top + rc.height / 2; }
    }
    if (!el) el = deepElementFromPoint(x, y);
    ripple(x, y);
    switch (p.type) {
      case 'double':
        clickOnce(el, x, y, 0, 1);
        clickOnce(el, x, y, 0, 2);
        fire(el, 'dblclick', evOpts(x, y, 0, 0, 2));
        break;
      case 'hold':
        down(el, x, y, 0, 1);
        try { await wait(r, p.hold); } finally { up(el, x, y, 0, 1); finish(el, x, y, 0, 1); }
        break;
      case 'right': clickOnce(el, x, y, 2); break;
      case 'middle': clickOnce(el, x, y, 1); break;
      default: clickOnce(el, x, y, 0);
    }
  }

  function getPoints() {
    const out = [];
    profile().points.forEach((p, row) => {
      if (p.enabled === false) return;
      const fail = (why) => { throw new Error(t('row', row + 1, why)); };
      const x = Number(p.x), y = Number(p.y), delay = Number(p.delay), hold = Number(p.hold_ms ?? 500);
      const useEl = p.target === 'element' && p.selector;
      if (![x, y, delay, hold].every(Number.isFinite)) fail(t('bad_num'));
      if (!useEl && !(x >= 0 && x < window.innerWidth && y >= 0 && y < window.innerHeight)) fail(t('out'));
      if (!(delay >= 1 && delay <= 60000)) fail(t('delay_err'));
      if (!(hold >= 1 && hold <= 60000)) fail(t('hold_err'));
      out.push({ x, y, type: p.type || 'left', delay, hold, selector: useEl ? p.selector : null });
    });
    return out;
  }

  // --- istatistik/durum
  let base = 0, timer = null;
  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  const isRunning = () => !!(run && !run.ended);

  function setRunningUI(on) {
    const b = $('#badge');
    b.textContent = t(on ? 'running' : 'ready');
    b.className = 'badge' + (on ? ' running' : '');
    $('#startBtn').disabled = on;
    $('#stopBtn').disabled = !on;
    layout();
  }
  let panelOpen = false;
  function layout() {
    $('#bubble').hidden = panelOpen || isRunning() || picking;
    $('#runbar').hidden = !isRunning() || panelOpen;
  }
  function setStatus(text, detail) {
    const s = $('#status'); s.textContent = text; s.dataset.custom = '1';
    if (detail != null) { const d = $('#detail'); d.textContent = detail; d.dataset.custom = '1'; }
  }
  let lastUi = 0;
  function updateStats(force) {
    if (!run) return;
    const now = performance.now();
    if (!force && now - lastUi < 120) return;
    lastUi = now;
    $('#sTotal').textContent = base + run.total;
    $('#sCycles').textContent = run.cycles;
    $('#sElapsed').textContent = fmt(Math.floor(((run.endedAt || Date.now()) - run.started) / 1000));
    if (isRunning()) {
      setStatus(t('in_progress'), t('cycle_status', run.cycle, run.index || run.count, run.count));
      $('#runInfo').textContent = t('cycle_status', run.cycle, run.index || run.count, run.count);
      $('#runSub').textContent = `${base + run.total} • ${fmt(Math.floor((Date.now() - run.started) / 1000))}`;
    }
  }

  let wakeLock = null;
  async function acquireWake() {
    if (S.keep_awake === false || !navigator.wakeLock || wakeLock) return;
    try {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    } catch (_) { wakeLock = null; }
  }
  function releaseWake() { try { if (wakeLock) wakeLock.release(); } catch (_) {} wakeLock = null; }
  document.addEventListener('visibilitychange', () => {
    if (!isRunning()) return;
    if (document.visibilityState === 'hidden') run.wasHidden = true;
    else { acquireWake(); if (run.wasHidden) { run.wasHidden = false; toast(t('bg_warn'), 'err'); } }
  });

  async function loop(r, points, cycles) {
    let result = 'done', error = null;
    try {
      let cycle = 0;
      while (!r.stopped) {
        cycle++; r.cycle = cycle;
        let completed = true;
        for (let i = 0; i < points.length; i++) {
          if (r.stopped) { completed = false; break; }
          await perform(r, points[i]);
          r.total++; r.index = i + 1;
          updateStats();
          if (await wait(r, points[i].delay)) { completed = false; break; }
        }
        if (completed) r.cycles = cycle;
        if (cycles > 0 && cycle >= cycles) break;
      }
      if (r.stopped) result = 'stopped';
    } catch (e) { result = 'error'; error = String((e && e.message) || e); }
    r.ended = true; r.endedAt = Date.now();
    base += r.total;
    clearInterval(timer);
    releaseWake();
    setRunningUI(false);
    $('#sTotal').textContent = base;
    $('#sCycles').textContent = r.cycles;
    $('#sElapsed').textContent = fmt(Math.floor((r.endedAt - r.started) / 1000));
    if (result === 'error') { setStatus(t('error') + error, t('saved')); toast(t('error') + error, 'err'); }
    else { setStatus(t(result === 'stopped' ? 'stopped' : 'done'), t('saved')); toast(t(result === 'stopped' ? 'stopped' : 'done')); }
  }

  function startClicking() {
    if (isRunning()) return;
    let points;
    try { points = getPoints(); } catch (e) { toast(e.message, 'err'); return; }
    if (!points.length) { toast(t('no_points'), 'err'); return; }
    save();
    const r = (run = { stopped: false, ended: false, total: 0, cycles: 0, cycle: 0, index: 0, count: points.length, started: Date.now(), wake: null });
    setRunningUI(true);
    clearInterval(timer);
    timer = setInterval(() => updateStats(true), 500);
    toast(t('started', points.length));
    acquireWake();
    setPanelOpen(false); // alt çubuktaki büyük DURDUR düğmesi görünür kalır
    loop(r, points, Math.max(0, Number(profile().cycles) || 0));
  }
  function stopClicking() {
    if (isRunning()) { run.stopped = true; if (run.wake) run.wake(); setStatus(t('stopping')); }
  }

  // =====================================================================
  //  KONUM SEÇME
  // =====================================================================
  function cssPath(el) {
    const uniq = (e) => { if (!e.id) return false; try { return document.querySelectorAll('#' + CSS.escape(e.id)).length === 1; } catch (_) { return false; } };
    const parts = [];
    while (el && el.nodeType === 1 && el !== document.documentElement) {
      if (uniq(el)) { parts.unshift('#' + CSS.escape(el.id)); break; }
      let part = el.localName;
      const parent = el.parentElement;
      if (parent) {
        const sibs = Array.from(parent.children).filter((c) => c.localName === el.localName);
        if (sibs.length > 1) part += `:nth-of-type(${sibs.indexOf(el) + 1})`;
      }
      parts.unshift(part);
      el = parent;
    }
    return parts.join(' > ');
  }

  // Not: touchstart'ta preventDefault() YAPILMAZ; yoksa tarayıcı click üretmez ve sayfa kaydırılamaz.
  const PICK_EVENTS = ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'auxclick', 'contextmenu', 'dblclick', 'touchstart', 'touchend', 'click'];
  let picking = false, touchStart = null, swallowUntil = 0;
  const inHost = (e) => (e.composedPath ? e.composedPath() : []).includes(host);

  function finalizePick(x, y, target) {
    let selector = '';
    try { selector = target && target.nodeType === 1 ? cssPath(target) : ''; } catch (_) {}
    endPick();
    swallowUntil = Date.now() + 600;
    profile().points.push(normPoint({ x, y, selector, group: groupFilter !== '__all__' ? groupFilter : 'Default' }));
    save(); renderPoints(); setHint(t('point_picked', x, y));
    setPanelOpen(true);
    const list = $('#points'); try { if (list.lastElementChild) list.lastElementChild.scrollIntoView({ block: 'nearest' }); } catch (_) {}
  }

  function onPickEvent(e) {
    if (inHost(e)) return; // İptal düğmesi çalışsın
    const first = (e.composedPath && e.composedPath()[0]) || e.target;
    if (e.type === 'touchstart') {
      const tc = e.touches && e.touches[0];
      touchStart = tc && e.touches.length === 1 ? { x: tc.clientX, y: tc.clientY } : null;
      e.stopImmediatePropagation(); // site görmesin ama kaydırma bozulmasın
      return;
    }
    if (e.type === 'touchend') {
      e.stopImmediatePropagation();
      const tc = e.changedTouches && e.changedTouches[0];
      if (tc && touchStart && !(e.touches && e.touches.length) && Math.hypot(tc.clientX - touchStart.x, tc.clientY - touchStart.y) < 10) {
        if (e.cancelable) e.preventDefault();
        touchStart = null;
        finalizePick(Math.round(tc.clientX), Math.round(tc.clientY), first);
      }
      touchStart = null;
      return;
    }
    e.preventDefault();
    e.stopImmediatePropagation();
    if (e.type === 'click' && picking) finalizePick(Math.round(e.clientX), Math.round(e.clientY), first);
  }
  // Seçim biter bitmez gelen "hayalet" tıklamayı sayfaya geçirme
  window.addEventListener('click', (e) => {
    if (Date.now() < swallowUntil && !inHost(e)) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);

  function beginPick() {
    if (picking) return;
    picking = true; touchStart = null;
    PICK_EVENTS.forEach((n) => window.addEventListener(n, onPickEvent, { capture: true, passive: false }));
    setPanelOpen(false);
    $('#pickText').textContent = t('pick_hint');
    $('#pickbar [data-act=pickCancel]').textContent = t('pick_cancel');
    $('#pickbar').hidden = false;
    layout();
  }
  function endPick() {
    if (!picking) return;
    picking = false;
    PICK_EVENTS.forEach((n) => window.removeEventListener(n, onPickEvent, { capture: true }));
    $('#pickbar').hidden = true;
    layout();
  }
  function cancelPick() { endPick(); setPanelOpen(true); }

  // =====================================================================
  //  PROFİL / GRUP / NOKTA ARAYÜZÜ
  // =====================================================================
  let groupFilter = '__all__';

  function renderProfiles() {
    $('#profile').innerHTML = Object.keys(S.profiles).sort().map((n) => `<option value="${esc(n)}">${esc(n)}</option>`).join('');
    $('#profile').value = S.current_profile;
    $('#cycles').value = profile().cycles || 0;
  }
  function renderGroups() {
    const sel = $('#groupFilter');
    sel.innerHTML = `<option value="__all__">${esc(t('all_groups'))}</option>` +
      profile().groups.map((g) => `<option value="${esc(g)}">${esc(g)}</option>`).join('');
    sel.value = profile().groups.includes(groupFilter) || groupFilter === '__all__' ? groupFilter : '__all__';
    groupFilter = sel.value;
  }
  function pointHtml(p, i) {
    const types = Object.entries(t('types')).map(([v, l]) => `<option value="${v}"${p.type === v ? ' selected' : ''}>${esc(l)}</option>`).join('');
    const groups = profile().groups.map((g) => `<option value="${esc(g)}"${p.group === g ? ' selected' : ''}>${esc(g)}</option>`).join('');
    const hidden = groupFilter !== '__all__' && p.group !== groupFilter ? ' hidden' : '';
    return `<div class="pt${p.enabled ? '' : ' off'}" data-i="${i}"${hidden}>
      <div class="pt-head"><span class="pt-n">#${i + 1}</span>
        <label class="chk"><input type="checkbox" data-f="enabled"${p.enabled ? ' checked' : ''}>${esc(t('t_active'))}</label>
        <span class="sp"></span><button class="icon" data-act="del" aria-label="${esc(t('delete_point'))}">✕</button></div>
      <div class="pt-grid">
        <label>X<input type="number" data-f="x" value="${esc(p.x)}" inputmode="numeric"></label>
        <label>Y<input type="number" data-f="y" value="${esc(p.y)}" inputmode="numeric"></label>
        <label>${esc(t('t_type'))}<select data-f="type">${types}</select></label>
        <label>${esc(t('t_delay'))}<input type="number" min="1" max="60000" data-f="delay" value="${esc(p.delay)}" inputmode="numeric"></label>
        ${p.type === 'hold' ? `<label>${esc(t('t_hold'))}<input type="number" min="1" max="60000" data-f="hold_ms" value="${esc(p.hold_ms)}" inputmode="numeric"></label>` : ''}
        <label>${esc(t('t_group'))}<select data-f="group">${groups}</select></label>
        <label>${esc(t('t_target'))}<select data-f="target">
          <option value="coords"${p.target === 'coords' ? ' selected' : ''}>${esc(t('target_coords'))}</option>
          <option value="element"${p.target === 'element' ? ' selected' : ''}>${esc(t('target_element'))}</option></select></label>
        ${p.target === 'element' ? `<label class="wide">${esc(t('t_selector'))}<input type="text" data-f="selector" value="${esc(p.selector)}" spellcheck="false" autocapitalize="off"></label>` : ''}
      </div></div>`;
  }
  function renderPoints() {
    const pts = profile().points;
    $('#points').innerHTML = pts.length ? pts.map(pointHtml).join('') : `<div class="empty">${esc(t('no_points'))}</div>`;
    $('#count').textContent = `${pts.length} POINTS`;
  }
  function setHint(text) {
    const h = $('#hint');
    if (text) { h.textContent = text; h.dataset.custom = '1'; } else { delete h.dataset.custom; h.textContent = t('capture_hint'); }
  }
  function updateTexts() {
    root.querySelectorAll('[data-i18n]').forEach((el) => (el.textContent = t(el.dataset.i18n)));
    $('#language').value = S.language;
    $('#touchOn').checked = !!S.touch_events;
    $('#awakeOn').checked = S.keep_awake !== false;
    setRunningUI(isRunning());
    if (!$('#status').dataset.custom) $('#status').textContent = t('ready_status');
    if (!$('#detail').dataset.custom) $('#detail').textContent = t('saved');
    if (!$('#hint').dataset.custom) $('#hint').textContent = t('capture_hint');
    renderGroups(); renderPoints();
  }

  async function createProfile() {
    const name = await dialog({ title: t('new_profile_title'), msg: t('new_profile_msg') });
    if (!name) return;
    if (S.profiles[name]) return toast(t('profile_exists'), 'err');
    S.profiles[name] = newProfile(); S.current_profile = name; groupFilter = '__all__';
    save(); renderProfiles(); renderGroups(); renderPoints();
  }
  async function deleteProfile() {
    if (Object.keys(S.profiles).length <= 1) return toast(t('min_one'), 'err');
    if (!(await dialog({ title: t('delete_profile'), msg: t('confirm_delete'), confirmOnly: true }))) return;
    delete S.profiles[S.current_profile];
    S.current_profile = Object.keys(S.profiles)[0]; groupFilter = '__all__';
    save(); renderProfiles(); renderGroups(); renderPoints();
  }
  function exportProfile() {
    try {
      const blob = new Blob([JSON.stringify({ name: S.current_profile, profile: profile() }, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = `${S.current_profile}.json`;
      document.documentElement.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 3000);
    } catch (e) { toast(t('export_err') + e.message, 'err'); }
  }
  async function importProfile(file) {
    if (!file) return;
    try {
      const payload = JSON.parse(await file.text());
      const prof = payload.profile || payload;
      if (!prof || typeof prof !== 'object' || !Array.isArray(prof.points || [])) throw new Error('Invalid file');
      const name = await dialog({ title: t('import_title'), msg: t('import_msg'), def: payload.name || file.name.replace(/\.json$/i, '') });
      if (!name) return;
      const item = { ...newProfile(), ...prof, points: (prof.points || []).map(normPoint) };
      if (!Array.isArray(item.groups)) item.groups = ['Default'];
      if (!item.groups.includes('Default')) item.groups.unshift('Default');
      item.points.forEach((p) => { if (!item.groups.includes(p.group)) item.groups.push(p.group); });
      S.profiles[name] = item; S.current_profile = name;
      save(); renderProfiles(); renderGroups(); renderPoints();
    } catch (e) { toast(t('import_err') + e.message, 'err'); }
  }
  async function addGroup() {
    const name = await dialog({ title: t('group_title'), msg: t('group_msg') });
    if (!name || profile().groups.includes(name)) return;
    profile().groups.push(name); save(); renderGroups(); renderPoints();
  }
  function applyHotkeys() {
    const start = $('#hkStart').value.trim(), stop = $('#hkStop').value.trim();
    const valid = (s) => s.split('+').some((p) => { const n = p.trim().replace(/^<|>$/g, ''); return n && !/^(ctrl|alt|shift|cmd|meta|win|super)(_[lr])?$/i.test(n); });
    if (!start || !stop || start.toLowerCase() === stop.toLowerCase()) return toast(t('hk_same'), 'err');
    if (!valid(start) || !valid(stop)) return toast(t('hk_bad'), 'err');
    S.hotkeys = { start, stop }; save(); toast(t('hk_ok'));
  }

  // =====================================================================
  //  PANEL AÇ/KAPA, SÜRÜKLEME
  // =====================================================================
  function setPanelOpen(open) {
    panelOpen = open;
    $('#panel').hidden = !open;
    layout();
  }
  function placeBubble() {
    const b = $('#bubble');
    const size = 54;
    const pos = S.pos || { x: window.innerWidth - size - 12, y: window.innerHeight - size - 90 };
    b.style.left = Math.max(0, Math.min(window.innerWidth - size, pos.x)) + 'px';
    b.style.top = Math.max(0, Math.min(window.innerHeight - size, pos.y)) + 'px';
  }

  (function bubbleDrag() {
    const b = $('#bubble');
    let sx, sy, ox, oy, moved = false, id = null;
    b.addEventListener('contextmenu', (e) => e.preventDefault());
    b.addEventListener('pointerdown', (e) => {
      id = e.pointerId;
      try { b.setPointerCapture(id); } catch (_) {}
      sx = e.clientX; sy = e.clientY; ox = b.offsetLeft; oy = b.offsetTop; moved = false;
    });
    b.addEventListener('pointermove', (e) => {
      if (id !== e.pointerId) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (!moved && Math.hypot(dx, dy) < 10) return;
      moved = true;
      b.style.left = Math.max(0, Math.min(window.innerWidth - 54, ox + dx)) + 'px';
      b.style.top = Math.max(0, Math.min(window.innerHeight - 54, oy + dy)) + 'px';
    });
    const end = (e) => {
      if (id !== e.pointerId) return;
      try { b.releasePointerCapture(id); } catch (_) {}
      id = null;
      if (moved) { S.pos = { x: b.offsetLeft, y: b.offsetTop }; save(); }
    };
    b.addEventListener('pointerup', end);
    b.addEventListener('pointercancel', end);
    // Açma işlemi click ile: dokunmatikte en güvenilir yol
    b.addEventListener('click', () => { if (!moved) setPanelOpen(true); });
  })();
  function fitViewport() {
    const vv = window.visualViewport;
    const zoomed = vv && vv.scale > 1.02;
    const vh = vv && !zoomed ? vv.height : window.innerHeight;
    const gap = vv && !zoomed ? Math.max(0, window.innerHeight - (vv.offsetTop + vv.height)) : 0; // ekran klavyesi
    host.style.setProperty('--vvh', vh + 'px');
    host.style.setProperty('--bot', gap + 10 + 'px');
    placeBubble();
  }
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', fitViewport);
    window.visualViewport.addEventListener('scroll', fitViewport);
  }
  window.addEventListener('orientationchange', () => setTimeout(fitViewport, 250));
  window.addEventListener('resize', fitViewport);

  // =====================================================================
  //  OLAY BAĞLAMA
  // =====================================================================
  root.addEventListener('click', (e) => {
    const tab = e.target.closest('.tab');
    if (tab) {
      root.querySelectorAll('.tab').forEach((x) => x.classList.toggle('active', x === tab));
      root.querySelectorAll('.pane').forEach((p) => p.classList.toggle('active', p.id === 'tab-' + tab.dataset.tab));
      return;
    }
    const a = e.target.closest('[data-act]');
    if (!a) return;
    switch (a.dataset.act) {
      case 'close': setPanelOpen(false); break;
      case 'open': setPanelOpen(true); break;
      case 'newProfile': createProfile(); break;
      case 'delProfile': deleteProfile(); break;
      case 'import': $('#importFile').click(); break;
      case 'export': exportProfile(); break;
      case 'addGroup': addGroup(); break;
      case 'pick': beginPick(); break;
      case 'pickCancel': cancelPick(); break;
      case 'manual': profile().points.push(normPoint({ x: 100, y: 100, group: groupFilter !== '__all__' ? groupFilter : 'Default' })); save(); renderPoints(); break;
      case 'start': startClicking(); break;
      case 'stop': stopClicking(); break;
      case 'applyHk': applyHotkeys(); break;
      case 'del': {
        const i = Number(a.closest('.pt').dataset.i);
        profile().points.splice(i, 1); save(); renderPoints(); break;
      }
    }
  });

  root.addEventListener('change', (e) => {
    const el = e.target;
    if (el.id === 'profile') { S.current_profile = el.value; groupFilter = '__all__'; save(); renderProfiles(); renderGroups(); renderPoints(); return; }
    if (el.id === 'groupFilter') { groupFilter = el.value; renderPoints(); return; }
    if (el.id === 'cycles') { profile().cycles = Math.max(0, Math.min(1000000, Math.floor(Number(el.value) || 0))); el.value = profile().cycles; save(); return; }
    if (el.id === 'language') { S.language = el.value; ['#status', '#detail', '#hint'].forEach((s) => delete $(s).dataset.custom); save(); updateTexts(); return; }
    if (el.id === 'touchOn') { S.touch_events = el.checked; save(); return; }
    if (el.id === 'awakeOn') { S.keep_awake = el.checked; save(); return; }
    if (el.id === 'importFile') { importProfile(el.files[0]); el.value = ''; return; }
    const card = el.closest && el.closest('.pt');
    const f = el.dataset && el.dataset.f;
    if (!card || !f) return;
    const p = profile().points[Number(card.dataset.i)];
    if (!p) return;
    if (f === 'enabled') p.enabled = el.checked;
    else if (['x', 'y', 'delay', 'hold_ms'].includes(f)) p[f] = Number(el.value);
    else p[f] = el.value;
    save();
    if (['type', 'target', 'enabled'].includes(f)) renderPoints();
  });

  // Panel içindeki tuşlar sayfanın kısayollarına gitmesin
  ['keydown', 'keyup', 'keypress'].forEach((n) => root.addEventListener(n, (e) => e.stopPropagation()));

  // =====================================================================
  //  KISAYOLLAR (pynput biçimi)
  // =====================================================================
  const KEY_ALIASES = { escape: 'esc', ' ': 'space', arrowup: 'up', arrowdown: 'down', arrowleft: 'left', arrowright: 'right', pageup: 'page_up', pagedown: 'page_down', control: 'ctrl' };
  function normKey(e) {
    if (/^Key[A-Z]$/.test(e.code)) return e.code.slice(3).toLowerCase();
    if (/^Digit\d$/.test(e.code)) return e.code.slice(5);
    const k = (e.key || '').toLowerCase();
    return KEY_ALIASES[k] || k;
  }
  function matchHotkey(spec, e) {
    if (!spec) return false;
    const need = { ctrl: false, alt: false, shift: false, meta: false };
    let key = null;
    for (const raw of spec.toLowerCase().split('+')) {
      const n = raw.trim().replace(/^<|>$/g, '').replace(/_[lr]$/, '');
      if (!n) continue;
      if (n === 'ctrl' || n === 'control') need.ctrl = true;
      else if (n === 'alt' || n === 'alt_gr') need.alt = true;
      else if (n === 'shift') need.shift = true;
      else if (['cmd', 'meta', 'win', 'super'].includes(n)) need.meta = true;
      else key = KEY_ALIASES[n] || n;
    }
    if (!key) return false;
    if (e.ctrlKey !== need.ctrl || e.altKey !== need.alt || e.shiftKey !== need.shift || e.metaKey !== need.meta) return false;
    return normKey(e) === key;
  }
  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    if (picking && e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); cancelPick(); return; }
    if (isRunning() && e.key === 'Escape') { e.preventDefault(); stopClicking(); return; }
    if (matchHotkey(S.hotkeys.start, e)) { e.preventDefault(); e.stopImmediatePropagation(); startClicking(); }
    else if (matchHotkey(S.hotkeys.stop, e)) { e.preventDefault(); e.stopImmediatePropagation(); stopClicking(); }
  }, true);

  // =====================================================================
  //  ZAMANLAMA
  // =====================================================================
  const localInput = (ms) => new Date(ms - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 19);
  setInterval(() => {
    const now = Date.now();
    if ($('#schStartOn').checked && $('#schStart').value && now >= new Date($('#schStart').value).getTime()) { $('#schStartOn').checked = false; startClicking(); }
    if ($('#schStopOn').checked && $('#schStop').value && now >= new Date($('#schStop').value).getTime()) { $('#schStopOn').checked = false; stopClicking(); }
  }, 500);

  // =====================================================================
  //  BAŞLANGIÇ
  // =====================================================================
  $('#hkStart').value = S.hotkeys.start;
  $('#hkStop').value = S.hotkeys.stop;
  $('#schStart').value = localInput(Date.now() + 60000);
  $('#schStop').value = localInput(Date.now() + 3600000);
  renderProfiles();
  updateTexts();
  fitViewport();
  setPanelOpen(false);
  try {
    GM_registerMenuCommand('Spont: Paneli aç / Open panel', () => setPanelOpen(true));
    GM_registerMenuCommand('Spont: ■ Durdur / Stop', () => stopClicking());
    GM_registerMenuCommand('Spont: ▶ Başlat / Start', () => startClicking());
  } catch (_) {}
})();
