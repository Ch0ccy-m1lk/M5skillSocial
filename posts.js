// posts.js — ES module

async function loadPosts() {
  try {
    const res = await fetch('posts.json');
    if (!res.ok) throw new Error('Failed to load posts.json');
    const posts = await res.json();
    renderFeed(posts);
  } catch (err) {
    console.error(err);
    document.getElementById('feed').innerHTML =
      '<p class="error">Could not load posts. Serve the files via an HTTP server.</p>';
  }
}

function createCard(post) {
  const card = document.createElement('article');
  card.className = 'card';

  card.innerHTML = `
    <header class="card-header">
      <img class="avatar" src="${post.avatar}" alt="${post.author} avatar">
      <div class="author">
        <strong>${post.author}</strong>
        <time datetime="${post.date}">${new Date(post.date).toLocaleDateString()}</time>
      </div>
    </header>

    <div class="card-image">
      <img src="${post.image}" alt="post image">
    </div>

    <div class="card-body">
      <p class="caption">${escapeHtml(post.caption)}</p>
      <p class="meta"><span class="likes">❤️ ${post.likes}</span> <span class="tags">${post.tags.join(' ')}</span></p>

      <details class="comments">
        <summary>Comments (${post.comments.length})</summary>
        <ul>
          ${post.comments.map(c => `<li><strong>${c.user}</strong> ${escapeHtml(c.text)}</li>`).join('')}
        </ul>
      </details>
    </div>
  `;

  return card;
}

function renderFeed(posts) {
  const feed = document.getElementById('feed');
  feed.innerHTML = '';
  posts.forEach(p => feed.appendChild(createCard(p)));
}

// simple HTML escaper for caption/comment content
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// initialize
loadPosts();

export {};
