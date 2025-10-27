import React, { Component } from "react";

class Validation extends Component {
    constructor(props) {
        super(props);
        this.state = {
            nom: "",
            password: "",
            error: "",
            affichage: ""
        }; 
        this.handleSubmit = this.handleSubmit.bind(this);
        this.handlePassword = this.handlePassword.bind(this);
    }

    handleSubmit(e) {
        e.preventDefault();
        this.setState({
            affichage: `Password: ${this.state.password} | Nom: ${this.state.nom}`
        });
    }

    handlePassword(e) {
        const value = e.target.value;
        this.setState({
            password: value,
            error: value.length < 4 ? "Le mot de passe doit avoir au moins 4 caractères" : ""
        });
    }

    render() {
        return (
            <form onSubmit={this.handleSubmit}>
                <h3>Entrer votre nom :</h3>
                <input
                    type="text"
                    value={this.state.nom}
                    placeholder="Tapez ici votre nom"
                    onChange={(e) => this.setState({ nom: e.target.value })}
                />
                <br />
                <br />
                <h3>Entrer votre mot de passe 1 :</h3>
                <input
                    type="password"
                    value={this.state.password}
                    onChange={this.handlePassword}
                    placeholder="Tapez ici votre mot de passe 1"
                />
                <br />
                <br />
                <h3>valider votre mot de passe 2 :</h3>
                <input
                    type="password"
                    value={this.state.password}
                    onChange={this.handlePassword}
                    placeholder="Tapez ici votre mot de passe 2"
                />
                <br />
                <br />
                {this.state.error && <p style={{ color: "red" }}>{this.state.error}</p>}
                <button type="submit">Afficher</button>

                <h3>{this.state.affichage}</h3>
            </form>
        );
    }
}

export default Validation;
