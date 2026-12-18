function recordCardMetric(metric) {
  if (location.origin !== 'https://uanvi.github.io' ||
      !location.pathname.startsWith('/newyear2027/')) return;

  const send = () => {
    fetch('https://newyear2027-stats.anvi-devmail.workers.dev/event/' + metric, {
      method: 'POST',
      keepalive: true,
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    }).catch(() => {
      // The cards also work without analytics or a network connection.
    });
  };

  if (document.prerendering) {
    document.addEventListener('prerenderingchange', send, { once: true });
  } else {
    send();
  }
}
