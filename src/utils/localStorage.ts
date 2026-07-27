export function getStorageItem<T> (key: string, fallback:T | null = null){
   try{
      const raw = localStorage.getItem(key);
      if(raw === null) return fallback;
      return JSON.parse(raw)
   } catch(error){
      console.log(`Error reading "${key}" from localStorage:`, error)
      return fallback;
   }
}
export function setStorageItem<T> (key: string, value:T):boolean{
   try{
      localStorage.setItem(key, JSON.stringify(value));
      return true;
   } catch(error){
      console.log(`Error reading "${key}" from localStorage:`, error)
      return false;
   }
}
export const removeStorageItem = (key: string) =>{
   try{
      localStorage.removeItem(key);
      return true;
   } catch(error){
      console.log(`Error reading "${key}" from localStorage:`, error)
      return false;
   }
}