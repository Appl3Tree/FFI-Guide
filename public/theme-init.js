(function () {
  try {
    var mirrored = localStorage.getItem('ff1-guide-theme');
    var theme = 'dark';
    if (mirrored === 'light' || mirrored === 'dark') {
      theme = mirrored;
    } else {
      var raw = localStorage.getItem('ff1Guide.state.v2') || localStorage.getItem('ff1Guide.state.v2:guest');
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.preferences && parsed.preferences.theme === 'light') {
          theme = 'light';
        }
      }
    }
    var root = document.documentElement;
    if (theme === 'light') {
      root.classList.remove('dark');
      root.dataset.theme = 'light';
    } else {
      root.classList.add('dark');
      root.dataset.theme = 'dark';
    }
  } catch {
    document.documentElement.classList.add('dark');
    document.documentElement.dataset.theme = 'dark';
  }
})();
