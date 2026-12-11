export const config = {
 startAt: '2026-12-15T00:00:00-04:00', endAt: '2027-01-01T00:00:00-04:00',
 prizes: [1000,600,200], claimDays: 7, retentionDays: 90,
 campaign:'zensy_run_2026_12', instagram:'https://www.instagram.com/zensyglobal/', // TODO #7 confirmar
 download:'https://zensyglobal.com/?utm_source=zensy_run&utm_medium=game&utm_campaign=zensy_run_2026_12',
 notice:'Para cobrar el premio necesitas una cuenta en Zensy con este WhatsApp.',
 goals:{players:2000,shareRate:.15,downloadRate:.08,registrationRate:.03,runsPerPlayer:4}, // TODO #10
 blocked:['zensy','admin','mierda','puta','puto','carajo','pendejo','imbecil','idiota','fuck','shit'],
};
export const number = x => new Intl.NumberFormat('es-BO').format(x);
export function contestState(c=config,now=Date.now()){return now<Date.parse(c.startAt)?'before':now>=Date.parse(c.endAt)?'closed':'open'}
export function validAlias(a){return /^[A-Za-z0-9áéíóúüñÁÉÍÓÚÜÑ _-]{3,18}$/u.test(a)&&!config.blocked.some(b=>a.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().includes(b))}
export function validPhone(p){return /^(\+591[67][0-9]{7}|\+1[2-9][0-9]{9})$/.test(p)}
