let songs = JSON.parse(localStorage.getItem("songs")) || [];
let editingId = null;

// ================== HIỂN THỊ ==================
function render(data = songs) {
    const tbody = document.getElementById("songTable");
    tbody.innerHTML = "";

    data.forEach(song => {
        tbody.innerHTML += `
            <tr>
                <td>${song.id}</td>
                <td>${song.title}</td>
                <td>${song.artist}</td>
                <td>
                    <button onclick="editSong(${song.id})">Sửa</button>
                    <button onclick="deleteSong(${song.id})">Xóa</button>
                </td>
            </tr>
        `;
    });
}

// ================== THÊM / CẬP NHẬT ==================
function handleSubmit() {
    const title = document.getElementById("title").value.trim();
    const artist = document.getElementById("artist").value.trim();

    // VALIDATE
    if (!title || !artist) {
        alert("Không được để trống!");
        return;
    }

    // UPDATE
    if (editingId !== null) {
        songs = songs.map(song => {
            if (song.id === editingId) {
                return { ...song, title, artist };
            }
            return song;
        });

        editingId = null;
        document.getElementById("formTitle").innerText = "🎵 Thêm bài hát";
        document.getElementById("submitBtn").innerText = "Thêm";
    } 
    // ADD
    else {
        const newSong = {
            id: songs.length ? songs[songs.length - 1].id + 1 : 1,
            title,
            artist
        };
        songs.push(newSong);
    }

    saveAndRender();
    resetForm();
}

// ================== SỬA ==================
function editSong(id) {
    const song = songs.find(s => s.id === id);

    document.getElementById("title").value = song.title;
    document.getElementById("artist").value = song.artist;

    editingId = id;

    document.getElementById("formTitle").innerText = "✏️ Sửa bài hát";
    document.getElementById("submitBtn").innerText = "Cập nhật";
}

// ================== XÓA ==================
function deleteSong(id) {
    if (confirm("Bạn có chắc muốn xóa?")) {
        songs = songs.filter(song => song.id !== id);
        saveAndRender();
    }
}

// ================== TÌM KIẾM ==================
function searchSong() {
    const keyword = document.getElementById("search").value.toLowerCase();

    const filtered = songs.filter(song =>
        song.title.toLowerCase().includes(keyword)
    );

    render(filtered);
}

// ================== HELPER ==================
function saveAndRender() {
    localStorage.setItem("songs", JSON.stringify(songs));
    render();
}

function resetForm() {
    document.getElementById("title").value = "";
    document.getElementById("artist").value = "";
}

// ================== LOAD TRANG ==================
render();