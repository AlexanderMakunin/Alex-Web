const profileContainer = document.createElement('div');
profileContainer.className = 'profile-container';

// Obtener datos del usuario
fetch('https://api.github.com/users/AlexanderMakunin')
  .then(response => response.json())
  .then(user => {
    profileContainer.innerHTML = `
      <img class="profile-avatar" src="${user.avatar_url}" alt="Avatar" />
      <div class="profile-info">
        <h2>${user.name || user.login}</h2>
        <p>${user.bio || ''}</p>
        <p><strong>Repositorios públicos:</strong> ${user.public_repos}</p>
        <p><strong>Seguidores:</strong> ${user.followers}</p>
        <p><strong>Ubicación:</strong> ${user.location || 'No especificada'}</p>
        <a href="${user.html_url}" target="_blank" class="profile-link">Ver perfil en GitHub</a>
      </div>
    `;
    document.getElementById('profile-root').appendChild(profileContainer);
  });

const container = document.createElement('div');
container.className = 'repo-container';

let allRepos = [];

function renderRepos(repos) {
  container.innerHTML = '';
  repos.forEach(repo => {
    const repoDiv = document.createElement('div');
    repoDiv.className = 'repo-box';

    const link = document.createElement('a');
    link.href = repo.html_url;
    link.textContent = repo.name;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';

    repoDiv.appendChild(link);
    container.appendChild(repoDiv);
  });
}

fetch('https://api.github.com/users/AlexanderMakunin/repos')
  .then(response => response.json())
  .then(repos => {
    if (Array.isArray(repos)) {
      allRepos = repos;
      renderRepos(allRepos);
      document.querySelector('.main-content').appendChild(container);
    } else {
      throw new Error('No se pudo obtener la lista de repositorios.');
    }
  })
  .catch(error => {
    const aviso = document.createElement('div');
    aviso.className = 'error-aviso';
    aviso.textContent = 'Error al cargar los repositorios: ' + error.message;
    document.querySelector('.main-content').appendChild(aviso);
  });

// Filtro de búsqueda
document.addEventListener('input', function(e) {
  if (e.target.id === 'repo-search') {
    const search = e.target.value.toLowerCase();
    const filtered = allRepos.filter(repo =>
      repo.name.toLowerCase().includes(search)
    );
    renderRepos(filtered);
  }
});

document.getElementById('cv-link').addEventListener('click', function(e) {
  e.preventDefault();
  document.getElementById('cv-modal').style.display = 'flex';
});
document.getElementById('cv-close').addEventListener('click', function() {
  document.getElementById('cv-modal').style.display = 'none';
});