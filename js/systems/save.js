export class SaveManager{
 constructor(){this.key='coral-gyroscope-progress';}
 save(data){try{localStorage.setItem(this.key,JSON.stringify(data));return true;}catch(e){return false;}}
 load(){try{return JSON.parse(localStorage.getItem(this.key)||'null');}catch(e){return null;}}
 clear(){try{localStorage.removeItem(this.key);}catch(e){}}
}
