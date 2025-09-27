// Set footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Reveal animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Contact form handler
function handleSubmit() {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  if (!name || !email) {
    alert('Please fill name and email');
    return;
  }
  alert(`Thanks ${name}, your message is prepared!`);
  document.querySelector('form').reset();
}
function openQR() {
  document.getElementById("qrOverlay").classList.add("active");
}

function closeQR() {
  document.getElementById("qrOverlay").classList.remove("active");
}
// Toggle the replicas options when clicking the card
document.getElementById('replicas-card').addEventListener('click', function(e) {
  // Prevent triggering if a button inside is clicked
  if(e.target.tagName === 'BUTTON') return;

  const options = document.getElementById('replicas-options');
  options.style.display = options.style.display === 'block' ? 'none' : 'block';
});

// Function to show selected 3D model
function showModel(model) {
  const container = document.getElementById('model-container');
  let iframeHTML = '';

  if(model === 'konark') {
    iframeHTML = `
      <iframe
        title="Sun Temple Konark by moniln"
        src="https://sketchfab.com/models/6cc905be2ae34e8091eb1eaa84a17738/embed"
        frameborder="0"
        allow="autoplay; fullscreen; vr"
        mozallowfullscreen="true"
        webkitallowfullscreen="true">
      </iframe>
    `;
  } else if(model === 'barabati') {
    iframeHTML = `
      <iframe 
        title="Barabati Fort 3D Model"
        src="https://sketchfab.com/models/be4432b8b18b451eb9081e959e348e6e/embed?autospin=0.2&autostart=1&ui_controls=1&ui_stop=0"
        frameborder="0"
        allow="autoplay; fullscreen; vr"
        allowfullscreen>
      </iframe>
    `;
  }

  container.innerHTML = iframeHTML;
}
function openModel(model) {
  const overlay = document.getElementById('model-overlay');
  const container = document.getElementById('overlay-container');
  let iframeHTML = '';

  if(model === 'konark') {
    iframeHTML = `
      <iframe
        title="Sun Temple Konark"
        src="https://sketchfab.com/models/6cc905be2ae34e8091eb1eaa84a17738/embed"
        frameborder="0"
        allow="autoplay; fullscreen; vr"
        mozallowfullscreen="true"
        webkitallowfullscreen="true">
      </iframe>
    `;
  } else if(model === 'barabati') {
    iframeHTML = `
      <iframe
        title="Barabati Fort"
        src="https://sketchfab.com/models/be4432b8b18b451eb9081e959e348e6e/embed?autospin=0.2&autostart=1&ui_controls=1&ui_stop=0"
        frameborder="0"
        allow="autoplay; fullscreen; vr"
        allowfullscreen>
      </iframe>
    `;
  }

  container.innerHTML = iframeHTML;
  overlay.classList.add('active');
}

function closeModel() {
  const overlay = document.getElementById('model-overlay');
  const container = document.getElementById('overlay-container');
  overlay.classList.remove('active');
  container.innerHTML = ''; // remove iframe to stop 3D model
}



