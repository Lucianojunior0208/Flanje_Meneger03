document.addEventListener("DOMContentLoaded", () => {

    // PRELOADER
    const preloader = document.getElementById("preloader");
    setTimeout(() => {
        preloader.style.opacity = "0";
        preloader.style.transition = "opacity 0.5s ease";
        setTimeout(() => preloader.style.display = "none", 500);
    }, 800);

    // FOTO
    const btnCadastrar = document.getElementById("btnCadastrar");
    const inputCamera = document.getElementById("inputCamera");
    const fotoBox = document.getElementById("fotoBox");
    const fotoTirada = document.getElementById("fotoTirada");
    let arquivoFoto;

    btnCadastrar.addEventListener("click", () => inputCamera.click());

    inputCamera.addEventListener("change", e => {
        arquivoFoto = e.target.files[0];
        if (arquivoFoto) {
            const reader = new FileReader();
            reader.onload = function(ev) {
                fotoTirada.src = ev.target.result;
                fotoBox.style.display = "block";
            };
            reader.readAsDataURL(arquivoFoto);
        }
    });

    // MODAL
    const btnEnviar = document.getElementById("btnEnviar");
    const btnConfirmSend = document.getElementById("btnConfirmSend");

    btnEnviar.addEventListener("click", () => {
        const pasta = document.getElementById("numeroPasta").value;
        const linha = document.getElementById("numeroLinha").value;
        const spool = document.getElementById("numeroSpool").value;
        const mat = document.getElementById("mat").value;
        const obs = document.getElementById("observacao").value;

        if (!arquivoFoto) {
            alert("Por favor, capture uma foto antes de enviar.");
            return;
        }

        document.getElementById("confPasta").textContent = pasta;
        document.getElementById("confLinha").textContent = linha;
        document.getElementById("confSpool").textContent = spool;
        document.getElementById("confMat").textContent = mat;
        document.getElementById("confObs").textContent = obs;
        document.getElementById("confFoto").src = fotoTirada.src;

        const modal = new bootstrap.Modal(document.getElementById("confirmModal"));
        modal.show();
    });

    btnConfirmSend.addEventListener("click", () => {
        const pasta = document.getElementById("numeroPasta").value;
        const linha = document.getElementById("numeroLinha").value;
        const spool = document.getElementById("numeroSpool").value;
        const mat = document.getElementById("mat").value;
        const obs = document.getElementById("observacao").value;
        const emailDestino = document.getElementById("emailDestino").value;

        if (!arquivoFoto) {
            alert("Erro: nenhuma foto para enviar.");
            return;
        }

        if (!emailDestino) {
            alert("Por favor, digite um email de destino.");
            return;
        }

        const reader = new FileReader();
        reader.onload = function(e) {
            const fotoBase64 = e.target.result.split(',')[1];

            const templateParams = {
                numero_pasta: pasta,
                numero_linha: linha,
                numero_spool: spool,
                matricula: mat,
                observacao: obs,
                attachments: [{ name: arquivoFoto.name, data: fotoBase64 }],
                to_email_1: emailDestino
            };

            emailjs.send("SEU_SERVICE_ID", "SEU_TEMPLATE_ID", templateParams)
            .then(() => {
                alert("Enviado com sucesso!");
                const modal = bootstrap.Modal.getInstance(document.getElementById("confirmModal"));
                modal.hide();
            }, (err) => {
                alert("Erro ao enviar: " + err);
            });
        };
        reader.readAsDataURL(arquivoFoto);
    });

});
