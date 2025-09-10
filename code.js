const form = document.querySelectorAll('input, textarea');

form.addEventListener('submit', (e) =>
{
    if (!validateForm()) {
        e.preventDefault();
    }
});

function validateForm() {
    const prenom = 
    document.getElementById('prenom');
    const nom =
    document.getElementById('nom');
    const sujet =
    document.getElementById('sujet');
    const message = document.getElementById('message');

    if (prenom.value.trim() ==="|| nom.value.trim() ===" || sujet.value.trim() === " || message.value.trim() ===") {
        alert('Veuillez remplir tous les champs obligatoires');
        return false;
        
    }
    return true;
}