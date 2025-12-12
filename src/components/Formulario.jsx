import { useState } from 'react';
import "../assets/index.css";

function Formulario() {

    const [formData, setFormData] = useState({
        disco: "",
        grupoInterprete: "",
        anoPublic: "",
        tipoDeMusica: "",
        localizacion: "",
        prestado: false,
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [id]: e.target.type === "checkbox" ? e.target.checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        let newErrors = {};

        if (formData.disco.length < 5) {
            newErrors.disco = "El disco debe tener al menos 5 caracteres.";
        }

        if (formData.grupoInterprete.length < 5) {
            newErrors.grupoInterprete = "El nombre del grupo o intérprete debe tener al menos 5 caracteres.";
        }

        const year = Number(formData.anoPublic);
        if (year < 1000 || year > 9999) {
            newErrors.anoPublic = "El año debe tener 4 dígitos.";
        }

        if (!/^ES-\d{3}[A-Z]{2}$/.test(formData.localizacion)) {
            newErrors.localizacion = "Formato incorrecto. Ejemplo válido: ES-001AA";
        }

        if (formData.tipoDeMusica === "") {
            newErrors.tipoDeMusica = "Debe seleccionar un género.";
        }

        if (Object.keys(newErrors).length > 0) {
            setError(newErrors);
            return;
        }

        setError({});
        console.log("Datos enviados:", formData);
    };


    return (
        <div className="form-container">

            <form onSubmit={handleSubmit}>

                <label htmlFor="disco">Nombre del disco:</label>
                <input id="disco" type="text" value={formData.disco}
                    onChange={handleChange} required />
                {error.disco && <span className="error-message">{error.disco}</span>}

                <label htmlFor="grupoInterprete">Nombre del grupo/Interprete:</label>
                <input id="grupoInterprete" type="text" value={formData.grupoInterprete}
                    onChange={handleChange} required />
                {error.grupoInterprete && <span className="error-message">{error.disco}</span>}

                <label htmlFor="anoPublic">Año de publicación:</label>
                <input id="anoPublic" type="number" value={formData.anoPublic}
                    onChange={handleChange} required />
                {error.anoPublic && <span className="error-message">{error.anoPublic}</span>}

                <label htmlFor="tipoDeMusica">Género de música:</label>
                <select id="tipoDeMusica" value={formData.tipoDeMusica}
                    onChange={handleChange}
                >
                    <option disabled value="">Seleccione un género</option>
                    <option value="rock">Rock</option>
                    <option value="progressive">Progressive</option>
                    <option value="punk">Punk</option>
                    <option value="trash">Trash</option>
                </select>
                {error.tipoDeMusica && <span className="error-message">{error.tipoDeMusica}</span>}

                <label htmlFor="localizacion">Localización:</label>
                <input id="localizacion" type="text" value={formData.localizacion}
                    onChange={handleChange} />
                {error.localizacion && <span className="error-message">{error.localizacion}</span>}

                <div className="checkbox-group">
                    <input id="prestado" type="checkbox"
                        checked={formData.prestado}
                        onChange={handleChange} />
                    <label htmlFor="prestado">Prestado</label>
                </div>

                <button type="submit">Enviar</button>
            </form>
        </div>
    );
}

export default Formulario;
