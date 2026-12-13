/* Only requested by the offline button. Reuse the manual's file list and worker. */
async function prepare() {
  const registration = await navigator.serviceWorker.register('../../sw.js', {scope:'../../'});
  const next = registration.installing || registration.waiting;
  if (next && next.state !== 'activated') {
    await new Promise((resolve, reject) => {
      next.addEventListener('statechange', () => {
        if (next.state === 'activated') resolve();
        if (next.state === 'redundant') reject();
      });
    });
  }
  if (typeof CONTENT === 'undefined') {
    await new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = '../content.js';
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
  }
  const items = Object.values(CONTENT.journeys).flatMap(j => j.steps)
    .concat(CONTENT.categories.flatMap(c => c.items));
  const files = [...new Set(items.map(i => i.file).filter(f => f?.endsWith('.md')))];
  const {active} = await navigator.serviceWorker.ready;
  return new Promise((resolve, reject) => {
    const {port1, port2} = new MessageChannel();
    port1.onmessage = ({data}) => {
      port1.close();
      if (data.ok && files.length) resolve(files.length);
      else reject();
    };
    active.postMessage({type:'precache', files}, [port2]);
  });
}

export async function saveSite() {
  let timer;
  try {
    const timeout = new Promise((_, reject) => {timer = setTimeout(reject, 90000);});
    return await Promise.race([prepare(), timeout]);
  } finally { clearTimeout(timer); }
}
