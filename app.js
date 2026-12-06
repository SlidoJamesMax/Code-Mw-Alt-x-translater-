const h4 = n => (((n % 65536) + 65536) % 65536).toString(16).toUpperCase().padStart(4, '0');
const uh = s => parseInt(s, 16);
const rv = s => s.split('').reverse().join('');
const fl = s => s.toUpperCase().replace(/[0-9A-F]/g, c => 'FEDCBA9876543210'['0123456789ABCDEF'.indexOf(c)]);

const ru = "йцукенгшщзхъфывапролджэячсмитьбюЙЦУКЕНГШЩЗХЪФЫВАПРОЛДЖЭЯЧСМИТЬБЮ";
const en = "qwertyuiop[]asdfghjkl;'zxcvbnm,.QWERTYUIOP{}ASDFGHJKL:\"ZXCVBNM<>";
const km = s => s.split('').map(c => ru.includes(c) ? en[ru.indexOf(c)] : (en.includes(c) ? ru[en.indexOf(c)] : c)).join('');

const m8 = h => [0,1,2,3].map(i => Math.floor(Math.random()*10) + h[i]).join('');
const um8 = b => { const c = b.replace(/[^0-9A-Fa-f]/g,''); return c.length < 8 ? c : c[1]+c[3]+c[5]+c[7]; };

function enc(t, p) {
  if (!t) return '';
  const a = Array.from(t).map(c => h4(c.charCodeAt(0)));
  if (p === 1) return a.join('/');
  if (p === 2) return a.map(c => h4(uh(c) + 1)).join('/');
  if (p === 3) return a.map(rv).join('/');
  if (p === 4) {
    const d = a.length % 2 ? [...a, '0020'] : a, r = [];
    for (let i = 0; i < d.length; i += 2) r.push(d[i].slice(0,2)+d[i+1].slice(0,2), d[i].slice(2)+d[i+1].slice(2));
    return r.join('/');
  }
  if (p === 5) {
    const d = [...a]; while (d.length % 4) d.push('0020'); const r = [];
    for (let i = 0; i < d.length; i += 4) for (let c = 0; c < 4; c++) r.push(d[i][c]+d[i+1][c]+d[i+2][c]+d[i+3][c]);
    return r.join('/');
  }
  if (p === 6) return a.map((c, i) => i % 2 === 0 ? c.slice(0,3) + 'XYZ'[i%3] + '/' + c[3] : c + 'XYZ'[i%3]).join('');
  if (p === 7) return a.map(c => c[3] + '41F').join('/');
  if (p === 8) return a.map(c => c.startsWith('00') ? 'F0' + c.slice(2) : c).join('/');
  if (p === 9) return a.map(c => c.slice(0,2) + '/' + c.slice(2)).join(' ');
  if (p === 10) return t[0] + a.slice(1).join('');
  if (p === 11) return Array.from(t).map(ch => {
    const up = ch !== ch.toLowerCase() && ch === ch.toUpperCase(), h = h4(ch.charCodeAt(0));
    return up ? (/[A-F]/.test(h) ? h.toLowerCase() : h + '^') : h;
  }).join('/');
  if (p === 12) return [...a.filter((_,i)=>i%2===0), ...a.filter((_,i)=>i%2===1)].join('/');
  if (p === 13) return a.map(fl).join('/');
  if (p === 14) return a.map((c,i) => i % 2 ? rv(c) : c).join('/');
  if (p === 15) return a.map(c => c + '/00' + c.slice(2)).join('/');
  if (p === 16) return a.map((c,i) => h4(uh(c) + (i % 2 === 0 ? 1 : -1))).join('/');
  if (p === 17) return '005B/' + a.join('-') + '/005D';
  if (p === 18) return a.map((c,i) => h4(uh(c) + i + 1)).join('/');
  if (p === 19) return a.map(c => { const pm = c[2]+c[0]+c[3]+c[1]; return pm.slice(0,3) + ((parseInt(pm[3],16)+2)%16).toString(16).toUpperCase(); }).join('/');
  if (p === 20) {
    const f = a.map(fl), j = [...f.filter((_,i)=>i%2===0), ...f.filter((_,i)=>i%2===1)];
    return j.map((c,i) => i % 2 ? rv(c) : c).join('/');
  }
  if (p === 21) {
    let sh = 0; return a.map((c,i) => { const h = h4(uh(c) + (i ? sh : 0)); sh = /[0-9]/.test(h[3]) ? +h[3] : 0; return h; }).join('/');
  }
  if (p === 22) return enc(km(t), 1);
  if (p === 23) return enc(t.split(' ').map(rv).join(' '), 1);
  if (p === 24) return a.map(m8).join('/');
  if (p === 25) return a.map((c,i) => c.slice(i%4) + c.slice(0, i%4)).join('/');
  if (p === 26) return a.map(c => c.split('').join('|')).join('//');
  if (p === 27) { const r = []; a.forEach((c,i) => { r.push(c); if ((i+1)%2===0) r.push('003F'); }); return r.join('/'); }
  if (p === 28) { const d = a.length % 2 ? [...a, '0020'] : a, r = []; for (let i=0; i<d.length; i+=2) r.push(rv(d[i])+d[i+1]); return r.join('/'); }
  if (p === 29) return a.map(c => c.startsWith('04') ? '00'+c.slice(2) : (c.startsWith('00') ? '04'+c.slice(2) : c)).join('/');
  if (p === 30) return enc(km(t).split(' ').map(rv).join(' '), 24);
  return '';
}

function dec(raw, p) {
  if (!raw) return '';
  const pt = raw.trim().split(/[\s/]+/).filter(Boolean);
  const ts = a => a.map(h => isNaN(uh(h)) ? '' : String.fromCharCode(uh(h))).join('');
  if (p === 1) return ts(pt);
  if (p === 2) return ts(pt.map(c => h4(uh(c) - 1)));
  if (p === 3) return ts(pt.map(rv));
  if (p === 4) { const r = []; for (let i=0; i<pt.length; i+=2) if (pt[i+1]) r.push(pt[i].slice(0,2)+pt[i+1].slice(0,2), pt[i].slice(2)+pt[i+1].slice(2)); return ts(r).trim(); }
  if (p === 5) { const r = []; for (let i=0; i<pt.length; i+=4) if (pt[i+3]) for (let k=0; k<4; k++) r.push(pt[i][k]+pt[i+1][k]+pt[i+2][k]+pt[i+3][k]); return ts(r).trim(); }
  if (p === 6) return ts(raw.replace(/[^0-9A-Fa-f]/g,'').match(/.{1,4}/g) || []);
  if (p === 7) return 'Скрытые 4-е цифры: ' + pt.map(x => x[0]).join(' ');
  if (p === 8) return ts(pt.map(c => c.toUpperCase().startsWith('F0') ? '00'+c.slice(2) : c));
  if (p === 9) return ts(raw.trim().split(/\s+/).map(x => x.replace(/\//g,'')));
  if (p === 10) return raw[0] + ts(raw.slice(1).replace(/[^0-9A-Fa-f]/g,'').match(/.{1,4}/g) || []);
  if (p === 11) return pt.map(t => { const u = t.endsWith('^') || /[a-f]/.test(t), ch = String.fromCharCode(uh(t.replace('^',''))); return u ? ch.toUpperCase() : ch.toLowerCase(); }).join('');
  if (p === 12) { const m = Math.ceil(pt.length/2), r = []; for (let i=0; i<m; i++) { r.push(pt[i]); if (pt[m+i]) r.push(pt[m+i]); } return ts(r); }
  if (p === 13) return ts(pt.map(fl));
  if (p === 14) return ts(pt.map((c,i) => i % 2 ? rv(c) : c));
  if (p === 15) return ts(pt.filter((_,i) => i % 2 === 0));
  if (p === 16) return ts(pt.map((c,i) => h4(uh(c) - (i % 2 === 0 ? 1 : -1))));
  if (p === 17) return ts(raw.replace(/^005B\/?|\/?005D$/gi,'').split('-').filter(Boolean));
  if (p === 18) return ts(pt.map((c,i) => h4(uh(c) - i - 1)));
  if (p === 19) return ts(pt.map(c => { const pm = c.slice(0,3) + ((parseInt(c[3],16)+14)%16).toString(16).toUpperCase(); return pm[1]+pm[3]+pm[0]+pm[2]; }));
  if (p === 20) { const u = pt.map((c,i) => i%2 ? rv(c) : c), m = Math.ceil(u.length/2), r = []; for (let i=0; i<m; i++) { r.push(u[i]); if (u[m+i]) r.push(u[m+i]); } return ts(r.map(fl)); }
  if (p === 21) { let sh = 0; return ts(pt.map((h,i) => { const v = h4(uh(h) - (i ? sh : 0)); sh = /[0-9]/.test(h[3]) ? +h[3] : 0; return v; })); }
  if (p === 22) return km(ts(pt));
  if (p === 23) return ts(pt).split(' ').map(rv).join(' ');
  if (p === 24) return ts(pt.map(um8));
  if (p === 25) return ts(pt.map((c,i) => i%4 === 0 ? c : c.slice(4-(i%4)) + c.slice(0,4-(i%4))));
  if (p === 26) return ts(raw.trim().split('//').map(x => x.replace(/\|/g,'').trim()).filter(Boolean));
  if (p === 27) return ts(pt.filter((_,i) => (i+1)%3 !== 0));
  if (p === 28) { const r = []; pt.forEach(p => { if (p.length >= 8) r.push(rv(p.slice(0,4)), p.slice(4,8)); }); return ts(r).trim(); }
  if (p === 29) return ts(pt.map(c => c.startsWith('00') ? '04'+c.slice(2) : (c.startsWith('04') ? '00'+c.slice(2) : c)));
  if (p === 30) return km(ts(pt.map(um8)).split(' ').map(rv).join(' '));
  return '';
}

function runApp(mode) {
  const p = +document.getElementById('sel').value;
  const inp = document.getElementById('inp').value;
  document.getElementById('out').value = mode === 'enc' ? enc(inp, p) : dec(inp, p);
}
function copyOut() {
  const o = document.getElementById('out');
  if (o.value) { o.select(); navigator.clipboard.writeText(o.value); }
}
function clearOut() {
  document.getElementById('inp').value = '';
  document.getElementById('out').value = '';
}
