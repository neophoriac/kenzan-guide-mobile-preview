export const RANKED_CLIENT_URL = 'assets/shogi-native-client.js';
let factoryLoad;

export function loadRankedEngine() {
  factoryLoad ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = RANKED_CLIENT_URL;
    script.onload = () => {
      script.remove();
      if (typeof script.createNativeShogiEngine === 'function') resolve(script.createNativeShogiEngine);
      else reject(new Error('Could not initialize the original Kenzan CPU.'));
    };
    script.onerror = () => {
      script.remove();
      reject(new Error('Could not load the original Kenzan CPU.'));
    };
    document.head.append(script);
  }).catch(error => {
    factoryLoad = undefined;
    throw error;
  });
  return factoryLoad;
}
