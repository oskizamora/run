import {RudderAnalytics} from '@rudderstack/analytics-js';
import {config} from './config.js';
const key=import.meta.env.VITE_RUDDERSTACK_WRITE_KEY,url=import.meta.env.VITE_RUDDERSTACK_DATA_PLANE_URL;
const a=key&&url?new RudderAnalytics():null;if(a)a.load(key,url);
let anon_id=null,country=null;
export function identify(uid,code){anon_id=uid;country=code===' +1'.trim()?'US':code==='+591'?'BO':null;if(a&&uid)a.setAnonymousId(uid)}
export function track(event,properties={}){const utm=new URLSearchParams(location.search);try{a?.track(event,{anon_id,campaign:config.campaign,utm_source:utm.get('utm_source'),utm_medium:utm.get('utm_medium'),utm_campaign:utm.get('utm_campaign'),device_type:/Mobi/i.test(navigator.userAgent)?'mobile':'desktop',country,...properties})}catch{}}
