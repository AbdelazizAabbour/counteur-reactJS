
import React, { useState } from "react";

export default function Inscription() {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [age, setAge] = useState("");
  const [classe, setClasse] = useState("");
  const [affichage, setAffichage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setAffichage(`Nom: ${nom} | Prénom: ${prenom}`);
    setAffichage(`Age: ${age} | Classe: ${classe}`);
  }

  function handleSupprimer() {
    setNom("");
    setPrenom("");
    setAge("");
    setClasse("");
    setAffichage("");
  }

  return (
    <div>
      <h3></h3>
      <h1>Inscription</h1>

      <form onSubmit={handleSubmit}>
        <label>Nom:</label>
        <input type="text" value={nom} onChange={(e) => setNom(e.target.value)} /><br/>

        <label>Prénom:</label>
        <input type="text" value={prenom} onChange={(e) => setPrenom(e.target.value)} /><br/>
        
        <label>Age:</label>
        <input type="text" value={age} onChange={(e) => setAge(e.target.value)} /><br/>

        <label>Classe:</label>
        <input type="text" value={classe} onChange={(e) => setClasse(e.target.value)} /><br/>

        <button type="submit">Afficher</button>
        <button type="button" onClick={handleSupprimer}>Supprimer</button>
      </form>

      <h3>{affichage}</h3>
    </div>
  );
}
