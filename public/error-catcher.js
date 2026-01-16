// public/error-catcher.js
window.addEventListener('error', function(event) {
  if (event.message.includes('removeChild') || event.filename.includes('frame_start')) {
    console.log('Script conflict error caught - preventing crash');
    event.preventDefault();
    return false;
  }
});

window.addEventListener('unhandledrejection', function(event) {
  console.log('Unhandled promise rejection:', event.reason);
});