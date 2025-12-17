// Elementos del DOM
const itemInput = document.getElementById('itemInput');
const addBtn = document.getElementById('addBtn');
const itemList = document.getElementById('itemList');
const itemCount = document.getElementById('itemCount');
const clearAllBtn = document.getElementById('clearAllBtn');

// Elementos del Modal
const customModal = document.getElementById('customModal');
const confirmBtn = document.getElementById('confirmBtn');
const cancelBtn = document.getElementById('cancelBtn');
const modalMessage = document.getElementById('modalMessage');

// Contador de items
let count = 0;

/**
 * Actualizar contador
 */
function updateCount() {
    count = itemList.children.length;
    itemCount.textContent = count;
}

/**
 * Función para mostrar el modal personalizado
 */
function showCustomConfirm(message) {
    return new Promise((resolve) => {
        modalMessage.textContent = message;
        customModal.classList.add('active');

        // Manejador para confirmar
        confirmBtn.onclick = () => {
            customModal.classList.remove('active');
            resolve(true);
        };

        // Manejador para cancelar
        cancelBtn.onclick = () => {
            customModal.classList.remove('active');
            resolve(false);
        };
    });
}

/**
 * Crear un nuevo item de lista
 */
function createListItem(text) {
    const li = document.createElement('li');
    li.className = 'list-item';
    
    li.innerHTML = `
        <span class="item-text">${text}</span>
        <input type="text" class="edit-input" value="${text}">
        <div class="item-buttons">
            <button class="btn-icon btn-edit" title="Editar">✏️</button>
            <button class="btn-icon btn-save" title="Guardar">✓</button>
            <button class="btn-icon btn-delete" title="Eliminar">🗑️</button>
        </div>
    `;
    
    return li;
}

/**
 * Añadir nuevo item
 */
function addItem() {
    const text = itemInput.value.trim();
    
    if (text === '') {
        alert('Por favor escribe algo antes de añadir');
        itemInput.focus();
        return;
    }
    
    const listItem = createListItem(text);
    itemList.appendChild(listItem);
    
    itemInput.value = '';
    itemInput.focus();
    
    updateCount();
}

/**
 * Eliminar item (Modificado para usar modal)
 */
async function deleteItem(listItem) {
    const confirmed = await showCustomConfirm('¿Estás seguro de eliminar este item?');
    if (confirmed) {
        listItem.remove();
        updateCount();
    }
}

/**
 * Activar modo edición
 */
function enableEditMode(listItem) {
    listItem.classList.add('editing');
    const editInput = listItem.querySelector('.edit-input');
    editInput.focus();
    editInput.select();
}

/**
 * Guardar edición
 */
function saveEdit(listItem) {
    const editInput = listItem.querySelector('.edit-input');
    const itemText = listItem.querySelector('.item-text');
    const newText = editInput.value.trim();
    
    if (newText === '') {
        alert('El texto no puede estar vacío');
        return;
    }
    
    itemText.textContent = newText;
    listItem.classList.remove('editing');
}

/**
 * Limpiar toda la lista (Modificado para usar modal)
 */
async function clearAll() {
    if (count === 0) {
        alert('La lista ya está vacía');
        return;
    }
    
    const confirmed = await showCustomConfirm(`¿Estás seguro de eliminar todos los ${count} items?`);
    if (confirmed) {
        itemList.innerHTML = '';
        updateCount();
    }
}

// Event Listeners
addBtn.addEventListener('click', addItem);

itemInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addItem();
    }
});

itemList.addEventListener('click', (e) => {
    const listItem = e.target.closest('.list-item');
    if (!listItem) return;
    
    if (e.target.classList.contains('btn-delete')) {
        deleteItem(listItem);
    }
    
    if (e.target.classList.contains('btn-edit')) {
        enableEditMode(listItem);
    }
    
    if (e.target.classList.contains('btn-save')) {
        saveEdit(listItem);
    }
});

itemList.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && e.target.classList.contains('edit-input')) {
        const listItem = e.target.closest('.list-item');
        saveEdit(listItem);
    }
});

itemList.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && e.target.classList.contains('edit-input')) {
        const listItem = e.target.closest('.list-item');
        listItem.classList.remove('editing');
    }
});

clearAllBtn.addEventListener('click', clearAll);

updateCount();