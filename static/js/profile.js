document.addEventListener("DOMContentLoaded", () => {
  const KEYS = {
    avatar: "demo_profile_avatar",
    name: "demo_profile_name",
    bio: "demo_profile_bio",
    following: "demo_profile_following",
    posts: "demo_profile_posts",
  };

  const statusToast = document.getElementById("statusToast");
  let toastTimer = null;

  const showToast = (msg) => {
    if (!statusToast) return;
    statusToast.textContent = msg;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      statusToast.textContent = "";
    }, 2500);
  };

  // ==========================================
  // 1. Tab Switching
  // ==========================================
  const tabButtons = document.querySelectorAll(".profile-tabs .tab-btn");
  const tabPanels = document.querySelectorAll(".tab-content .tab-panel");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => b.classList.remove("active"));
      tabPanels.forEach((panel) => panel.classList.remove("active"));

      btn.classList.add("active");
      const targetTabId = btn.getAttribute("data-tab");
      const targetPanel = document.getElementById(targetTabId);

      if (targetPanel) {
        targetPanel.classList.add("active");
      }
    });
  });

  // ==========================================
  // 2. Client-Side Profile Avatar Upload
  // ==========================================
  const avatarImg = document.querySelector(".profile-avatar");
  const avatarInput = document.getElementById("avatarInput");
  const changeAvatarBtn = document.getElementById("changeAvatarBtn");

  const savedAvatar = localStorage.getItem(KEYS.avatar);
  if (savedAvatar && avatarImg) {
    avatarImg.src = savedAvatar;
  }

  if (changeAvatarBtn && avatarInput) {
    changeAvatarBtn.addEventListener("click", () => avatarInput.click());
  }
  if (avatarImg && avatarInput) {
    avatarImg.style.cursor = "pointer";
    avatarImg.title = "Click to change profile picture";
    avatarImg.addEventListener("click", () => avatarInput.click());
  }

  if (avatarInput && avatarImg) {
    avatarInput.addEventListener("change", (event) => {
      const file = event.target.files?.[0];
      if (!file) return;

      if (!file.type.startsWith("image/")) {
        showToast("Please select a valid image file.");
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result;
        avatarImg.src = dataUrl;
        try {
          localStorage.setItem(KEYS.avatar, dataUrl);
          showToast("Profile avatar updated.");
        } catch (err) {
          showToast("Avatar preview updated (too large for storage).");
        }
      };
      reader.readAsDataURL(file);
    });
  }

  // ==========================================
  // 3. Live Bio & Display Name Editor
  // ==========================================
  const displayNameEl = document.getElementById("profileDisplayName");
  const bioTextEl = document.getElementById("bioText");
  const editBioBtn = document.getElementById("editBioBtn");
  const bioEditorForm = document.getElementById("bioEditorForm");
  const editNameInput = document.getElementById("editNameInput");
  const editBioInput = document.getElementById("editBioInput");
  const cancelBioBtn = document.getElementById("cancelBioBtn");

  const savedName = localStorage.getItem(KEYS.name);
  const savedBio = localStorage.getItem(KEYS.bio);
  if (savedName && displayNameEl) displayNameEl.textContent = savedName;
  if (savedBio && bioTextEl) bioTextEl.textContent = savedBio;

  if (editBioBtn && bioEditorForm) {
    editBioBtn.addEventListener("click", () => {
      if (editNameInput && displayNameEl) {
        editNameInput.value = displayNameEl.textContent.trim();
      }
      if (editBioInput && bioTextEl) {
        editBioInput.value = bioTextEl.textContent.trim();
      }
      bioEditorForm.classList.toggle("hidden");
    });
  }

  if (cancelBioBtn && bioEditorForm) {
    cancelBioBtn.addEventListener("click", () => {
      bioEditorForm.classList.add("hidden");
    });
  }

  if (bioEditorForm) {
    bioEditorForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const newName = editNameInput?.value.trim();
      const newBio = editBioInput?.value.trim();

      if (newName && displayNameEl) {
        displayNameEl.textContent = newName;
        localStorage.setItem(KEYS.name, newName);
      }
      if (newBio && bioTextEl) {
        bioTextEl.textContent = newBio;
        localStorage.setItem(KEYS.bio, newBio);
      }

      bioEditorForm.classList.add("hidden");
      showToast("Profile name and bio saved.");
    });
  }

  // ==========================================
  // 4. Client-Side "Add Demo Post" Card
  // ==========================================
  const toggleAddPostBtn = document.getElementById("toggleAddPostBtn");
  const addDemoPostForm = document.getElementById("addDemoPostForm");
  const cancelPostBtn = document.getElementById("cancelPostBtn");
  const postTitleInput = document.getElementById("postTitleInput");
  const postCategoryInput = document.getElementById("postCategoryInput");
  const postThumbInput = document.getElementById("postThumbInput");
  const videoGrid = document.querySelector("#videos-tab .video-grid");
  const emptyVideosMsg = document.getElementById("emptyVideosMsg");
  const postsCountEl = document.getElementById("postsCount");
  const basePosts = Number(postsCountEl?.textContent.trim()) || 0;

  const getSavedPosts = () => {
    try {
      return JSON.parse(localStorage.getItem(KEYS.posts) || "[]");
    } catch {
      return [];
    }
  };

  const renderPostCard = (post) => {
    if (!videoGrid) return;
    if (emptyVideosMsg) emptyVideosMsg.classList.add("hidden");

    const card = document.createElement("div");
    card.className = "video-card";

    const thumbHtml = post.thumb
      ? `<img src="${post.thumb}" alt="${post.title}" />`
      : `<div class="video-thumb-placeholder"><i class="fa-solid fa-play thumb-play-icon"></i></div>`;

    card.innerHTML = `
      <div class="video-thumb">${thumbHtml}</div>
      <div class="video-info">
        <h4 class="video-title">${post.title}</h4>
        <span class="video-meta">${post.views} views • ${post.category}</span>
      </div>
    `;

    videoGrid.prepend(card);
  };

  const savedPosts = getSavedPosts();
  savedPosts.forEach(renderPostCard);

  if (postsCountEl) {
    postsCountEl.textContent = String(basePosts + savedPosts.length);
  }

  if (toggleAddPostBtn && addDemoPostForm) {
    toggleAddPostBtn.addEventListener("click", () => {
      addDemoPostForm.classList.toggle("hidden");
    });
  }

  if (cancelPostBtn && addDemoPostForm) {
    cancelPostBtn.addEventListener("click", () => {
      addDemoPostForm.classList.add("hidden");
      addDemoPostForm.reset();
    });
  }

  if (addDemoPostForm) {
    addDemoPostForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = postTitleInput?.value.trim();
      const category = postCategoryInput?.value.trim() || "Demo";
      if (!title) return;

      const createAndSave = (thumbDataUrl) => {
        const newPost = {
          title,
          category,
          views: 0,
          thumb: thumbDataUrl || "",
        };

        const updated = [...getSavedPosts(), newPost];
        try {
          localStorage.setItem(KEYS.posts, JSON.stringify(updated));
        } catch {
          showToast("Post added (thumbnail too large for storage).");
        }

        renderPostCard(newPost);
        if (postsCountEl) {
          postsCountEl.textContent = String(basePosts + updated.length);
        }

        addDemoPostForm.reset();
        addDemoPostForm.classList.add("hidden");
        showToast("Demo post added.");
      };

      const thumbFile = postThumbInput?.files?.[0];
      if (thumbFile && thumbFile.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = () => createAndSave(reader.result);
        reader.readAsDataURL(thumbFile);
      } else {
        createAndSave("");
      }
    });
  }

  // ==========================================
  // 6. Share Profile Link & Reset Demo Data
  // ==========================================
  const shareProfileBtn = document.getElementById("shareProfileBtn");
  if (shareProfileBtn) {
    shareProfileBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        showToast("Profile link copied to clipboard.");
      } catch {
        showToast("Copy link from address bar: " + window.location.href);
      }
    });
  }

  const resetDemoBtn = document.getElementById("resetDemoBtn");
  if (resetDemoBtn) {
    resetDemoBtn.addEventListener("click", () => {
      Object.values(KEYS).forEach((key) => localStorage.removeItem(key));
      window.location.reload();
    });
  }
});
