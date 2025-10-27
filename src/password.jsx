import React, { useState } from "react";

function Validation() {
    const [nom, setNom] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [affichage, setAffichage] = useState("");

    function handleSubmit(e) {
    e.preventDefault();
    setAffichage(`Password: ${password} | Nom: ${nom}`);
    
  }

    const handlePassword = (e) => {
        const value = e.target.value;
        setPassword(value);
        setError(value.length < 4 ? "Le mot de passe doit avoir au moins 4 caractères" : "");
    };

    return (
      
         <form onSubmit={handleSubmit}>
            <h3>Entrer votre nom :</h3> 

            <input type="text" 
            value={nom} 
            placeholder="Tapez ici votre nom"
            onChange={(e) => 
            setNom(e.target.value)} />
            <br/>  <br/>
            <h3>Entrer votre mot de passe 1 :</h3>
            <input
                type="password"
                value={password}
                onChange={handlePassword}
                placeholder="Tapez ici votre mot de passe 1"
            /> 
            <br /><br />

            <h3>valider votre mot de passe 2 :</h3>
            <input
                type="password"
                value={password}
                onChange={handlePassword}
                placeholder="Tapez ici votre mot de passe 2"
            /> 
            <br /><br />
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <button type="submit">Afficher</button>

             <h3>{affichage}</h3>
         </form>
        

        
    );
}

export default Validation;
