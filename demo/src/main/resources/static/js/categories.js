let editingId = null;

document.addEventListener('DOMContentLoaded', function() {
    loadCategories();
    document.getElementById('categoryForm').addEventListener('submit', handleFormSubmit);
});

function loadCategories() {
    fetch('/admin/api/categories')
        .then(res => res.json())
        .then(categories => {
            const grid = document.getElementById('categoriesGrid');
            grid.innerHTML = categories.map(cat => `
                <div>
                    <h3>${cat.name}</h3>
                    <p>${cat.description || ''}</p>
                    <span>${cat.status}</span>
                    <button onclick="editCategory(${cat.id})">Edit</button>
                    <button onclick="deleteCategory(${cat.id})">Delete</button>
                </div>
            `).join('');
        });
}

function openAddModal() {
    editingId = null;
    document.getElementById('categoryForm').reset();
    document.getElementById('categoryModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('categoryModal').style.display = 'none';
}

function editCategory(id) {
    fetch(`/admin/api/categories/${id}`)
        .then(res => res.json())
        .then(cat => {
            editingId = id;
            document.getElementById('categoryName').value = cat.name;
            document.getElementById('categoryDescription').value = cat.description || '';
            document.getElementById('categoryStatus').value = cat.status;
            document.getElementById('categoryModal').style.display = 'block';
        });
}

function deleteCategory(id) {
    if (!confirm('Delete this category?')) return;
    fetch(`/admin/api/categories/${id}`, { method: 'DELETE' })
        .then(() => { loadCategories(); });
}

function handleFormSubmit(e) {
    e.preventDefault();
    const data = {
        name: document.getElementById('categoryName').value,
        description: document.getElementById('categoryDescription').value,
        status: document.getElementById('categoryStatus').value
    };
    const method = editingId ? 'PUT' : 'POST';
    const url = editingId ? `/admin/api/categories/${editingId}` : '/admin/api/categories';
    fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(() => {
        closeModal();
        loadCategories();
    });
}
