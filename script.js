const sky = document.querySelector('.sky');
for (let i = 0; i < 65; i++) {
  const star = document.createElement('span');
  star.className = 'star';
  star.style.left = Math.random() * 100 + '%';
  star.style.top = Math.random() * 100 + '%';
  star.style.animationDelay = -Math.random() * 4 + 's';
  sky.appendChild(star);
}
const greet = document.querySelector('#greet');
if (greet) {
  const greetings = ['Hello from this little corner of the universe!', 'Hope your day is full of good things.', 'A new idea could be just one hello away.', 'Every great adventure starts with a simple hello.'];
  let index = 0;
  greet.addEventListener('click', () => {
    document.querySelector('#message').textContent = greetings[index];
    index = (index + 1) % greetings.length;
  });
}
const contact = document.querySelector('#contact-form');
if (contact) {
  contact.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(contact);
    const subject = encodeURIComponent('Website message from ' + data.get('name'));
    const body = encodeURIComponent(data.get('message') + '\n\nFrom: ' + data.get('name') + '\nEmail: ' + data.get('email'));
    window.location.href = 'mailto:hello@example.com?subject=' + subject + '&body=' + body;
  });
}
