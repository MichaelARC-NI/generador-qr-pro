const tipoQrSelect = document.getElementById('tipo-qr');
const inputPrincipal = document.getElementById('input-principal');
const labelPrincipal = document.getElementById('label-principal');
const notaAyuda = document.getElementById('nota-ayuda');
const grupoMensaje = document.getElementById('grupo-mensaje');
const inputMensaje = document.getElementById('input-mensaje');
const btnGenerar = document.getElementById('btn-generar');
const contenedorQr = document.getElementById('contenedor-qr');
const btnDescargar = document.getElementById('btn-descargar');

let canvasQRCreado = null;

// Manejar cambios en el selector para mostrar/ocultar el textarea de mensaje
tipoQrSelect.addEventListener('change', (e) => {
    const valor = e.target.value;
    
    // Limpiamos los campos al cambiar de opción
    inputPrincipal.value = ''; 
    inputMensaje.value = '';

    if (valor === 'texto') {
        labelPrincipal.textContent = '2. Ingresa el texto o enlace:';
        inputPrincipal.placeholder = 'Ej: https://tupagina.com o Hola mundo...';
        notaAyuda.textContent = 'Pega aquí cualquier enlace o texto que quieras convertir.';
        grupoMensaje.classList.add('oculto'); // Ocultamos el mensaje
    } 
    else if (valor === 'whatsapp') {
        labelPrincipal.textContent = '2. Número de WhatsApp:';
        inputPrincipal.placeholder = 'Ej: 50512345678';
        notaAyuda.textContent = 'Ingresa el número con el código de país (sin el signo +).';
        grupoMensaje.classList.remove('oculto'); // Mostramos el mensaje
    } 
    else if (valor === 'telegram') {
        labelPrincipal.textContent = '2. Usuario de Telegram:';
        inputPrincipal.placeholder = 'Ej: tu_usuario';
        notaAyuda.textContent = 'Ingresa el nombre de usuario sin el @.';
        grupoMensaje.classList.remove('oculto'); // Mostramos el mensaje
    }
});

btnGenerar.addEventListener('click', () => {
    const tipo = tipoQrSelect.value;
    const datoPrincipal = inputPrincipal.value.trim();
    const mensaje = inputMensaje.value.trim();
    let urlFinal = '';

    if (!datoPrincipal) {
        alert('Por favor, ingresa el dato principal (Enlace, Número o Usuario).');
        return;
    }

    // Construcción dinámica del enlace
    if (tipo === 'whatsapp') {
        urlFinal = `https://wa.me/${datoPrincipal}`;
        if (mensaje) {
            // encodeURIComponent codifica los espacios y caracteres especiales para URLs
            urlFinal += `?text=${encodeURIComponent(mensaje)}`;
        }
    } 
    else if (tipo === 'telegram') {
        urlFinal = `https://t.me/${datoPrincipal}`;
        if (mensaje) {
            urlFinal += `?text=${encodeURIComponent(mensaje)}`;
        }
    } 
    else {
        // Si es texto libre o enlace normal
        urlFinal = datoPrincipal;
    }

    contenedorQr.innerHTML = '';

    QRCode.toCanvas(urlFinal, { 
        width: 200,
        margin: 2,
        color: { dark: '#000000', light: '#ffffff' }
    }, (error, canvas) => {
        if (error) {
            console.error(error);
            alert('Hubo un error al generar el código.');
            return;
        }
        
        canvasQRCreado = canvas;
        contenedorQr.appendChild(canvas);
        btnDescargar.classList.remove('oculto');
    });
});

btnDescargar.addEventListener('click', () => {
    if (!canvasQRCreado) return;

    const enlace = document.createElement('a');
    enlace.download = 'codigo-qr.png';
    enlace.href = canvasQRCreado.toDataURL('image/png');
    enlace.click();
});
