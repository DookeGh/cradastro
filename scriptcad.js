
document.getElementById("cep").addEventListener("blur", (evento)=> {
    const elemento = evento.target;
    const cepDado = elemento.value;

    if(!cepDado === 8){
        return;
    }
    fetch(`https://viacep.com.br/ws/${cepDado}/json/`)
        .then(Response => Response.json())
        .then(data =>{
            if(!data.error){
                document.getElementById("logradouro").value = data.logradouro;
                document.getElementById("bairro").value = data.bairro;
                document.getElementById("cidade").value = data.localidade;
                document.getElementById("estado").value = data.uf;
            }else{
                alert("erro")
            }
        })
        .catch(error => console.log("erro ao buscar o cep: ", error));

});

const form = document.getElementsByClassName('leForm')
const cepInput = document.getElementById('cep')
const lograInput = document.getElementById('logradouro')
const bairroInput = document.getElementById('bairro')
const cidadeInput = document.getElementById('cidade')
const estaInput = document.getElementById('estado')
const numeInput = document.getElementById('numero')

function saveFormData() {
    const formData = {
        cep: cepInput.value,
        logradouro: lograInput.value,
        bairro: bairroInput.value,
        cidade: cidadeInput.value,
        estado: estaInput.value,
        numero: numeInput.value
    };

    localStorage.setItem('formData', JSON.stringify(formData));
}

cepInput.addEventListener('input', saveFormData);
lograInput.addEventListener('input', saveFormData);
bairroInput.addEventListener('input', saveFormData);
cidadeInput.addEventListener('input', saveFormData);
estaInput.addEventListener('input', saveFormData);
numeInput.addEventListener('input', saveFormData);

function loadFormData() {
    const storedData = localStorage.getItem('formData');

    if(storedData) {
        const formData = JSON.parse(storedData);
        cepInput.value = formData.cep || '';
        lograInput.value = formData.logradouro || '';
        bairroInput.value = formData.bairro || '';
        cidadeInput.value = formData.cidade || '';
        estaInput.value = formData.estado || '';
        numeInput.value = formData.numero || '';
    }
}

window.onload = loadFormData;