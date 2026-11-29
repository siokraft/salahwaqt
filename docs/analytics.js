const measurementId = 'G-7L8NGPE7ZT';

window.dataLayer = window.dataLayer || [];
function gtag() {
  window.dataLayer.push(arguments);
}

gtag('js', new Date());
gtag('config', measurementId);

const googleTag = document.createElement('script');
googleTag.async = true;
googleTag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
document.head.append(googleTag);

const downloadEvents = {
  'download-windows': 'download_windows_click',
  'download-linux': 'download_linux_click',
  'download-microsoft-store': 'download_store_click',
};

for (const [id, eventName] of Object.entries(downloadEvents)) {
  const link = document.getElementById(id);
  link?.addEventListener('click', () => {
    if (link.getAttribute('href')) gtag('event', eventName);
  });
}
