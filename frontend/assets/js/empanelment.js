// Logo details for modal (add more info as needed)
const logoDetails = {
  'CGHS': {
    desc: 'Central Government Health Scheme (CGHS) empanelment for government employees and pensioners.'
  },
  'PM-JAY': {
    desc: 'Pradhan Mantri Jan Arogya Yojana (PM-JAY) provides health coverage to economically vulnerable Indians.'
  },
  'ECHS': {
    desc: 'Ex-Servicemen Contributory Health Scheme (ECHS) for ex-servicemen and their dependents.'
  },
  'Medi Assist': {
    desc: 'Medi Assist is a leading TPA providing health insurance services.'
  },
  'STAR HEALTH': {
    desc: 'Star Health - India\'s leading private Health Insurance company..'
  },
  'Aditya Birla': {
    desc: 'Aditya Birla Health Insurance empanelment.'
  },
  'Manipal Cigna': {
    desc: 'Manipal Cigna Health Insurance empanelment.'
  },
  'Max Bupa': {
    desc: 'Max Bupa Health Insurance empanelment.'
  },
  'ICICI Lombard': {
    desc: 'ICICI Lombard General Insurance empanelment.'
  },
  'Raksha TPA': {
    desc: 'Raksha TPA empanelment for health insurance.'
  },
  'Chola MS': {
    desc: 'Chola MS General Insurance empanelment.'
  },
  'Reliance': {
    desc: 'Reliance General Insurance empanelment.'
  }
};

const logoCards = document.querySelectorAll('.logo-card');
const modal = document.getElementById('logoModal');
const modalLogo = document.getElementById('modalLogo');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const closeBtn = document.querySelector('.close-btn');

logoCards.forEach(card => {
  card.addEventListener('click', () => {
    const name = card.getAttribute('data-name');
    const img = card.querySelector('img').src;
    modalLogo.src = img;
    modalLogo.alt = name;
    modalTitle.textContent = name;
    modalDesc.textContent = logoDetails[name]?.desc || 'More information about the empanelment will appear here.';
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  });
});

closeBtn.onclick = function() {
  modal.style.display = 'none';
  document.body.style.overflow = '';
};

// window.onclick = function(event) {
//   if (event.target === modal) {
//     modal.style.display = 'none';
//     document.body.style.overflow = '';
//   }
// };

// document.addEventListener('keydown', function(event) {
//   if (event.key === 'Escape') {
//     modal.style.display = 'none';
//     document.body.style.overflow = '';
//   }
// }); 