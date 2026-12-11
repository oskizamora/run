import {doc,getDoc,writeBatch,serverTimestamp} from 'firebase/firestore';
import {db,checkToken} from './firebase.js';
import {validAlias,validPhone} from './config.js';
export async function registerPlayer(uid,{alias,whatsapp,marketingOptIn}){
 if(!validAlias(alias)||!validPhone(whatsapp)||typeof marketingOptIn!=='boolean')throw Error('Revisa tus datos.');
 await checkToken();const a=doc(db,'aliases',alias.toLowerCase()),p=doc(db,'players',uid);
 if((await getDoc(a)).exists())throw Error('Este alias ya está tomado.');
 if((await getDoc(p)).exists())throw Error('Ya tienes un registro.');
 const batch=writeBatch(db);batch.set(a,{uid});batch.set(doc(db,'phones',whatsapp),{uid});batch.set(doc(db,'contacts',uid),{whatsapp,consentAt:serverTimestamp(),marketingOptIn});batch.set(p,{alias,bestScore:0,bestAt:serverTimestamp(),lastWriteAt:serverTimestamp(),lastDurationMs:0});
 try{await batch.commit()}catch(e){if(e.code==='permission-denied'){if((await getDoc(a)).exists())throw Error('Este alias ya está tomado.');throw Error('Este WhatsApp ya está registrado en otro celular.')}throw e}
}
export async function renamePlayer(uid,oldAlias,alias){if(!validAlias(alias))throw Error('Elige otro nombre.');if(alias===oldAlias)return;await checkToken();const b=writeBatch(db);if(alias.toLowerCase()!==oldAlias.toLowerCase()){const a=doc(db,'aliases',alias.toLowerCase());if((await getDoc(a)).exists())throw Error('Este alias ya está tomado.');b.set(a,{uid});b.delete(doc(db,'aliases',oldAlias.toLowerCase()))}b.update(doc(db,'players',uid),{alias});await b.commit()}
