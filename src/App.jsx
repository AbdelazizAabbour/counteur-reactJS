// // import React from "react";

// // class App extends React.Component {
// //   constructor(props) {
// //     super(props);
// //     this.state = {
// //       count: 0
// //     };
// //   }

// //   render() {
// //     const { msg } = this.props;

// //     return (
// //       <div style={{ textAlign: "center", marginTop: "50px" }}>
// //         <h1>This is App Function Component</h1>
// //         <p>Parent Msg : {msg}</p>

// //         <h1>count : {this.state.count}</h1>
// //         <button style={{marginRight: "10px", backgroundColor: "red" , padding: "10px 20px" , borderRadius: "5px" , border: "none" , fontWeight: "bold"}}
// //           onClick={() =>
// //             this.setState({ count: this.state.count - 1 })
// //           }
// //         >
// //          --- ne9ade ---
// //         </button>
// //         <button style={{marginLeft: "10px",  color: "black" ,  backgroundColor: "green" , padding: "10px 20px" , borderRadius: "5px" , border: "none" , fontWeight: "bold"}}
// //           onClick={() =>
// //             this.setState(
// //               { count: this.state.count + 1 }
// //             )}
// //         >
// //          +++ Zide +++
// //         </button>


// //       </div>
// //     );
// //   }
// // }

// // export default App;



import React, { useState } from "react";

function App(props) {

  const [count, setCount] = useState(0);
  

  const { msg } = props;

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>This is App Function Component</h1>
      <p>Parent Msg : {msg}</p>

      <h1>count : {count}</h1>

  
      <button 
        onClick={() => setCount(count - 1)}
      >
        --- ne9ade ---
      </button>

      
      <button 
        onClick={() => setCount(count + 1)}
      >
        +++ Zide +++
      </button>
    </div>
  );
}

export default App;



// // import React from 'react';

// // class MessageClass extends React.Component {
// //   constructor(props) {
// //     super(props);
// //     this.state = {
// //       message: "Bien venu visiteur",
// //       btnMessage: "Inscription",
// //       inscript: false
// //     };
// //   }
  

// //  Inscription = () => {
// //     if (!this.state.inscript) {
// //       this.setState({
// //         message: "Votre inscription est effectuee",
// //         btnMessage: "Merci",
// //         inscript: true
// //       }, () => {
// //         alert("Inscription réussie!"); 
// //       });
// //     }
// //   };



// //   //  handleInscription = () => {
// //   //   if (!this.state.inscript) {
// //   //     this.state.message = "Votre inscription est effectuee";  
// //   //     this.state.btnMessage = "Merci";
// //   //     this.state.inscript = true;
// //   //   }
// //   // };
 

// //   // updateMessage = () => {
// //   //   this.setState({ message: "Votre inscription est effectuee" });
// //   // };

// //   // updateBtnMessage = () => {
// //   //   this.setState({ btnMessage: "Merci" });
// //   // };

// //   // updateInscript = () => {
// //   //   this.setState({ inscript: true });
// //   // };

// //   // handleInscription = () => {
// //   //   if (!this.state.inscript) {
// //   //     this.updateMessage();
// //   //     this.updateBtnMessage();
// //   //     this.updateInscript();
// //   //   }() => {
// //   //        alert("Inscription réussie!"); 
// //   //      };
// //   // };


// //   render() {
// //     return (
// //       <div>
// //         <h3>{this.state.message}</h3>
// //         <button onClick={this.Inscription}>
// //           {this.state.btnMessage}
// //         </button>
// //       </div>
// //     );
// //   }
// // }

// // export default MessageClass;