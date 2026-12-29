// ১. প্রজেক্ট: [নাম, বর্ণনা, ছবি, টেকনোলজি]
const projects = [
  ['Neural Network', 'Advanced AI system for predictive analytics.', 'neural-network', ['TensorFlow', 'Python', 'CUDA']],
  ['Quantum Cloud', 'Next generation cloud infrastructure.', 'quantum-cloud', ['AWS', 'Kubernetes', 'Docker']],
  ['Blockchain Vault', 'Secure decentralized storage solution.', 'blockchain-vault', ['Ethereum', 'Solidity', 'Web3']],
  ['Cyber Defense', 'Real-time threat detection and response.', 'cyber-defense', ['Zero Trust', 'AI', 'Encryption']],
  ['Data Nexus', 'Big data processing platform.', 'data-nexus', ['Spark', 'Hadoop', 'Kafka']],
  ['AR Interface', 'Augmented reality data visualization.', 'ar-interface', ['Unity', 'ARCore']],
  ['IoT Matrix', 'Connected devices with edge computing.', 'iot-matrix', ['MQTT', 'Edge AI', '5G']]
];

projects.forEach(([name, text, image, tech]) => {
  const badges = tech.map(item => `<span class="badge">${item}</span>`).join('');
  document.querySelector('#projects').innerHTML += `
    <div class="swiper-slide">
      <div class="card h-100">
        <img src="images/${image}.jpg" alt="${name}">
        <h3 class="h5 mt-3 text-uppercase">${name}</h3>
        <p class="sub">${text}</p>
        <div>${badges}</div>
        <div><a href="#about" class="gradient">EXPLORE</a></div>
      </div>
    </div>`;
});

// ২. Swiper (3D carousel)
new Swiper('.swiper', {
  effect: 'coverflow',
  coverflowEffect: { rotate: 30, depth: 200, slideShadows: false },
  centeredSlides: true,
  loop: true,
  slidesPerView: 1.3,
  breakpoints: { 768: { slidesPerView: 3.6 } },
  autoplay: { delay: 5000 },
  keyboard: { enabled: true },
  pagination: { el: '.swiper-pagination', clickable: true },
  navigation: { nextEl: '.next', prevEl: '.prev' }
});

// ৩. Skill: [আইকন, নাম, শতাংশ, ক্যাটাগরি]
const skills = [
  ['⚛️', 'React.js', 95, 'frontend'], ['🟢', 'Node.js', 90, 'backend'], ['📘', 'TypeScript', 88, 'frontend'],
  ['☁️', 'AWS', 92, 'cloud'], ['🐳', 'Docker', 85, 'cloud'], ['🐍', 'Python', 93, 'backend'],
  ['☸️', 'Kubernetes', 82, 'cloud'], ['◈', 'GraphQL', 87, 'backend'], ['🤖', 'TensorFlow', 78, 'emerging'],
  ['🔗', 'Blockchain', 75, 'emerging'], ['💚', 'Vue.js', 85, 'frontend'], ['🍃', 'MongoDB', 90, 'backend']
];

function showSkills(category) {
  let html = '';
  skills.forEach(([icon, name, level, type]) => {
    if (category === 'all' || category === type) {
      html += `
        <div class="hexagon"><div>
          <div class="fs-1">${icon}</div>
          <b class="small text-uppercase">${name}</b>
          <div class="progress my-1" style="height: 4px"><div class="progress-bar" style="width: ${level}%"></div></div>
          <small>${level}%</small>
        </div></div>`;
    }
  });
  document.querySelector('#skillList').innerHTML = html;
}
showSkills('all');

document.querySelectorAll('[data-category]').forEach(button => {
  button.addEventListener('click', () => showSkills(button.dataset.category));
});

// ৪. সংখ্যা দেখা গেলে গণনা শুরু হবে
const watcher = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      new countUp.CountUp(entry.target, Number(entry.target.dataset.target)).start();
      watcher.unobserve(entry.target);
    }
  });
});
document.querySelectorAll('.number').forEach(item => watcher.observe(item));

// ৫. মোবাইল মেনু বন্ধ করা
document.querySelectorAll('#menu a').forEach(link => {
  link.addEventListener('click', () => bootstrap.Collapse.getInstance(document.querySelector('#menu'))?.hide());
});

// ৬. ফর্ম
const form = document.querySelector('#contactForm');
form.addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#success').classList.remove('d-none');
  form.reset();
});
