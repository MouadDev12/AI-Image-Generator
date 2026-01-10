(function () {
  const body = document.body;
  const themeBtn = document.querySelector('.theme-toggle');
  const promptForm = document.getElementById('prompt-form');
  const promptEl = document.getElementById('prompt');
  const randomBtn = document.getElementById('random-prompt-btn');
  const modelEl = document.getElementById('model-select');
  const countEl = document.getElementById('count-select');
  const ratioEl = document.getElementById('ratio-select');
  const generateBtn = document.getElementById('generate-btn');
  const gallery = document.getElementById('gallery');

  // Theme initialization
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    body.classList.add('light');
  }

  // Theme toggle
  themeBtn.addEventListener('click', () => {
    body.classList.toggle('light');
    const mode = body.classList.contains('light') ? 'light' : 'dark';
    localStorage.setItem('theme', mode);

    const icon = themeBtn.querySelector('i');
    icon.classList.toggle('fa-moon', mode !== 'light');
    icon.classList.toggle('fa-sun', mode === 'light');
  });

  // Prompt suggestions
  const suggestions = [
    'A futuristic city floating above the ocean at sunset, ultra-detailed, cinematic',
    'A cozy cabin in a snowy forest, warm lights, photorealistic, 50mm lens',
    'A cyberpunk samurai standing in neon rain, dramatic lighting, high contrast',
    'A dragon flying over mountains, volumetric clouds, epic fantasy concept art',
    'A minimal product render of a smartwatch on marble, soft shadows, studio lighting',
    'A surreal landscape with giant flowers and tiny people, whimsical, pastel palette',
  ];
  randomBtn.addEventListener('click', () => {
    const sample = suggestions[Math.floor(Math.random() * suggestions.length)];
    promptEl.value = sample;
    promptEl.focus();
  });

  // Autosize textarea (basic)
  const autoResize = () => {
    promptEl.style.height = 'auto';
    promptEl.style.height = `${Math.min(promptEl.scrollHeight, 260)}px`;
  };
  promptEl.addEventListener('input', autoResize);
  autoResize();

  // Helpers
  function getSizeFromRatio(ratio) {
    switch (ratio) {
      case '1/1': return { w: 800, h: 800 };
      case '16/9': return { w: 1280, h: 720 };
      case '9/16': return { w: 720, h: 1280 };
      default: return { w: 800, h: 800 };
    }
  }

  function placeholderUrl(query, w, h) {
    // Unsplash random placeholder for preview. Replace with your real API result URLs.
    const encoded = encodeURIComponent(query);
    // cache-buster to ensure different images:
    const stamp = Date.now() + Math.floor(Math.random() * 1000);
    return `https://source.unsplash.com/random/${w}x${h}?${encoded}&t=${stamp}`;
  }

  function setGeneratingState(isGenerating) {
    generateBtn.disabled = isGenerating;
    const btnIcon = generateBtn.querySelector('i');
    const btnText = generateBtn.querySelector('span');
    if (isGenerating) {
      btnIcon.classList.remove('fa-wand-magic-sparkles');
      btnIcon.classList.add('fa-spinner', 'fa-spin');
      btnText.textContent = 'Generating...';
    } else {
      btnIcon.classList.remove('fa-spinner', 'fa-spin');
      btnIcon.classList.add('fa-wand-magic-sparkles');
      btnText.textContent = 'Generate';
    }
  }

  function clearGallery() {
    while (gallery.firstChild) gallery.removeChild(gallery.firstChild);
  }

  function addImageCard(src) {
    const card = document.createElement('div');
    card.className = 'card';

    const img = document.createElement('img');
    img.src = src;
    img.alt = 'Generated image';
    img.loading = 'lazy';

    const actions = document.createElement('div');
    actions.className = 'actions';

    const openBtn = document.createElement('button');
    openBtn.type = 'button';
    openBtn.className = 'btn';
    openBtn.innerHTML = '<i class="fa-solid fa-up-right-from-square"></i><span>Open</span>';
    openBtn.addEventListener('click', () => window.open(src, '_blank'));

    const downloadBtn = document.createElement('button');
    downloadBtn.type = 'button';
    downloadBtn.className = 'btn';
    downloadBtn.innerHTML = '<i class="fa-solid fa-download"></i><span>Download</span>';
    downloadBtn.addEventListener('click', async () => {
      try {
        const res = await fetch(src);
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ai-image-${Date.now()}.jpg`;
        a.click();
        URL.revokeObjectURL(url);
      } catch (e) {
        alert('Failed to download image.');
      }
    });

    actions.appendChild(openBtn);
    actions.appendChild(downloadBtn);
    card.appendChild(img);
    card.appendChild(actions);
    gallery.appendChild(card);
  }

  // Form handling (replace placeholderUrl with actual API integration when ready)
  promptForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const prompt = promptEl.value.trim();
    const model = modelEl.value;
    const count = parseInt(countEl.value, 10);
    const ratio = ratioEl.value;

    if (!prompt || !model || !count || !ratio) {
      alert('Please fill out the prompt, model, count, and aspect ratio.');
      return;
    }

    clearGallery();
    setGeneratingState(true);

    try {
      const { w, h } = getSizeFromRatio(ratio);

      // Simulate generation delay for UX. Replace with real API call.
      await new Promise((resolve) => setTimeout(resolve, 600));

      for (let i = 0; i < count; i++) {
        const src = placeholderUrl(`${prompt} ${model}`, w, h);
        addImageCard(src);
      }
    } catch (err) {
      console.error(err);
      alert('An error occurred while generating images.');
    } finally {
      setGeneratingState(false);
    }
  });
})();