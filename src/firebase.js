import {initializeApp} from 'firebase/app';
import {getAuth,signInAnonymously,setPersistence,browserLocalPersistence} from 'firebase/auth';
import {getFirestore} from 'firebase/firestore';
import {initializeAppCheck,ReCaptchaV3Provider,getToken} from 'firebase/app-check';
const env=import.meta.env;
export const configured=Boolean(env.VITE_FIREBASE_API_KEY&&env.VITE_FIREBASE_PROJECT_ID&&env.VITE_FIREBASE_APP_ID&&env.VITE_RECAPTCHA_SITE_KEY);
export let app,auth,db,appCheck;
if(configured){app=initializeApp({apiKey:env.VITE_FIREBASE_API_KEY,projectId:env.VITE_FIREBASE_PROJECT_ID,appId:env.VITE_FIREBASE_APP_ID,authDomain:env.VITE_FIREBASE_AUTH_DOMAIN});auth=getAuth(app);db=getFirestore(app);appCheck=initializeAppCheck(app,{provider:new ReCaptchaV3Provider(env.VITE_RECAPTCHA_SITE_KEY),isTokenAutoRefreshEnabled:true})}
export async function session(){await setPersistence(auth,browserLocalPersistence);await auth.authStateReady();if(auth.currentUser?.isAnonymous)return auth.currentUser;if(auth.currentUser)await auth.signOut();return (await signInAnonymously(auth)).user}
export async function checkToken(){try{await getToken(appCheck)}catch{throw Object.assign(new Error('Desactiva el bloqueador para entrar al ranking'),{code:'app-check'})}}
