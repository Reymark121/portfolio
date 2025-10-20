// ===== MODAL FUNCTIONALITY =====
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.getElementById('closeModal');

document.querySelectorAll('.open-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    const card = e.target.closest('.card');
    const title = card.dataset.title;
    const desc = card.dataset.desc;
    const imgs = JSON.parse(card.dataset.imgs || '[]');

    modalBody.innerHTML = `
      <h2>${title}</h2>
      <p style="color:var(--muted)">${desc}</p>
      ${imgs.map(src => `<img class='carousel-img' src='${src}' alt='${title} image'>`).join('')}
    `;
    modal.classList.add('open');
  });
});

closeModal.addEventListener('click', () => modal.classList.remove('open'));
modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });


// ===== CONTACT FORM =====
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

form.addEventListener('submit', async e => {
  e.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    formMsg.textContent = "⚠️ Please fill out all fields.";
    formMsg.style.color = "#ff6666";
    return;
  }

  const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  if (!emailPattern.test(email)) {
    formMsg.textContent = "⚠️ Invalid email address.";
    formMsg.style.color = "#ff6666";
    return;
  }

  try {
    formMsg.textContent = "⏳ Sending...";
    formMsg.style.color = "var(--muted)";

    const data = new FormData(form);
    const response = await fetch(form.action, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" }
    });

    if (response.ok) {
      formMsg.textContent = "✅ Message sent successfully!";
      formMsg.style.color = "var(--accent)";
      form.reset();
    } else {
      formMsg.textContent = "❌ There was an error. Please try again.";
      formMsg.style.color = "#ff6666";
    }
  } catch (error) {
    formMsg.textContent = "⚠️ Network error. Check your internet connection.";
    formMsg.style.color = "#ff6666";
  }
});
