(function () {
  try {
    var raw = localStorage.getItem('ff1Guide.state.v2') || localStorage.getItem('ff1Guide.state.v2:guest');
    var theme = 'dark';
    if (raw) {
      var parsed = JSON.parse(raw);
      if (parsed && parsed.preferences && parsed.preferences.theme === 'light') {
        theme = 'light';
      }
    } else if (localStorage.getItem('ff1-guide-theme') === 'light') {
      theme = 'light';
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
