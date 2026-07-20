export const getStorageItem = (key, fallback = null) =>{
   try{
      const raw = localStorage.getItem(key);
      if(raw === null) return fallback;
      return JSON.parse(raw)
   } catch(error){
      console.log(`Error reading "${key}" from localStorage:`, error)
      return fallback;
   }
}
export const setStorageItem = (key, value) =>{
   try{
      localStorage.setItem(key, JSON.stringify(value));
      return true;
   } catch(error){
      console.log(`Error reading "${key}" from localStorage:`, error)
      return false;
   }
}
export const removeStorageItem = (key) =>{
   try{
      localStorage.removeItem(key);
      return true;
   } catch(error){
      console.log(`Error reading "${key}" from localStorage:`, error)
      return false;
   }
}