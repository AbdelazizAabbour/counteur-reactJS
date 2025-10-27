import React, { useState } from 'react';

const MessageArrow = () => {
  const [message, setMessage] = useState("Bienvenue visiteur");
  const [btnMessage, setBtnMessage] = useState("inscription");
  const [inscrit, setInscrit] = useState(false);
  const bienvenue = () => {
    setMessage("Bienvenue visiteur");
    setBtnMessage("inscription");
    setInscrit(false);
  };
  const inscription = () => {
    setMessage("Votre inscription est effectue");
    setBtnMessage("Merci");
    setInscrit(true);
  };
  const merci = () => {
    setMessage("Merci pour votre visite");
    setBtnMessage("a bientot");
    setInscrit(false);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>From Arrow Function</h1>
      <h3>{message}</h3>
      <div>
        <button onClick={bienvenue}>bienvenue</button>
        <button onClick={inscription}>
          inscription
        </button>
        <button onClick={merci}>
          merci
        </button>
      </div>

      {inscrit && <><label>Hi user</label></>}
    </div>
  );
};

export default MessageArrow;