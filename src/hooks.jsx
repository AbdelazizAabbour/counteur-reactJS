import React, { useState } from "react";

function MessageAbdolaziz() {
  let [message, setMessage] = useState("Bien venu visiteur");
  let [btnMessage, setBtnMessage] = useState("Inscription");
  let [inscript, setInscript] = useState(false);


  function inscriptionV1(e){
    setMessage("Votre inscription est effectuee");
    setBtnMessage("Merci");
    setInscript(true);
    alert("Nadi 1");
  };

  function inscriptionV2(e){

    message = "Votre inscription est effectuee";
    btnMessage = "Merci";
    setInscript(true);
    alert("Nadi 2");
  };

  function inscriptionF(e){
    setMessage("Votre inscription pas effectuee");
    setBtnMessage("Merci");
    setInscript(true);
    alert("Na9es Faux");
  };

 
  return (
    <div>
      <h1>Message Function</h1>
      <h3>{message}</h3>

      <button onClick={(e) => inscriptionV1()}>
        {btnMessage}
      </button>

      <button onClick={(e) => inscriptionV2()}>
        {btnMessage}
      </button>

      <button onClick={(e) => inscriptionF()}>
        {btnMessage}
      </button>
    </div>
    
  );
}

export default MessageAbdolaziz;
