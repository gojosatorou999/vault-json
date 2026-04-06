document.addEventListener('DOMContentLoaded', () => {
    const jsonInput = document.getElementById('json-input');
    const storeBtn = document.getElementById('store-btn');
    const clearBtn = document.getElementById('clear-btn');
    const displayId = document.getElementById('display-id');
    const copyIdBtn = document.getElementById('copy-id-btn');
    const storageResultArea = document.getElementById('storage-id-result');

    const retrieveIdInput = document.getElementById('retrieve-id-input');
    const retrieveBtn = document.getElementById('retrieve-btn');
    const resultDisplay = document.getElementById('result-display');

    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');

    function showToast(message, isError = false) {
        toastMsg.textContent = message;
        if (isError) {
            toast.classList.add('error');
        } else {
            toast.classList.remove('error');
        }
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    }

    // Function to handle storage
    async function storeData() {
        try {
            const data = jsonInput.value.trim();
            if (!data) return showToast('Please enter some JSON data.', true);

            let parsedData;
            try {
                parsedData = JSON.parse(data);
            } catch (err) {
                return showToast('Invalid JSON format.', true);
            }

            storeBtn.disabled = true;
            storeBtn.textContent = 'Storing...';

            const response = await fetch('/api/store', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(parsedData)
            });

            const result = await response.json();
            if (response.ok) {
                displayId.textContent = result.id;
                storageResultArea.style.display = 'block';
                showToast('Success! Data stored safely.');
            } else {
                showToast(result.error || 'Check server logs.', true);
            }
        } catch (error) {
            showToast('Connection failed.', true);
        } finally {
            storeBtn.disabled = false;
            storeBtn.textContent = 'Store Data';
        }
    }

    // Function to handle retrieval
    async function retrieveData() {
        try {
            const id = retrieveIdInput.value.trim();
            if (!id) return showToast('Please enter a valid unique ID.', true);

            retrieveBtn.disabled = true;
            retrieveBtn.textContent = 'Wait...';

            const response = await fetch(`/api/retrieve/${id}`);
            const result = await response.json();

            if (response.ok) {
                resultDisplay.textContent = JSON.stringify(result, null, 4);
                resultDisplay.style.display = 'block';
                showToast('Success! Data retrieved.');
            } else {
                resultDisplay.style.display = 'none';
                showToast(result.error || 'Data not found.', true);
            }
        } catch (error) {
            showToast('Connection failed.', true);
        } finally {
            retrieveBtn.disabled = false;
            retrieveBtn.textContent = 'Retrieve Data';
        }
    }

    // Event Listeners
    storeBtn.addEventListener('click', storeData);
    retrieveBtn.addEventListener('click', retrieveData);
    
    clearBtn.addEventListener('click', () => {
        jsonInput.value = '';
        storageResultArea.style.display = 'none';
    });

    copyIdBtn.addEventListener('click', () => {
        const idText = displayId.textContent;
        navigator.clipboard.writeText(idText);
        showToast('ID copied to clipboard!');
    });
});
