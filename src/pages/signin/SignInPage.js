import React, { Component } from "react";
import { Button, TextField } from "@material-ui/core";
import styled from "styled-components";
import { inject, observer } from "mobx-react";

import "./SignInPage.scss";
import ErrorMessage from "../../components/ErrorMessage";

const Heading = styled.h1`
  margin-top: 0;
`;

const FormContainer = styled.div`
  max-width: 480px;
  width: 100%;
  background-color: #edf4ff;
  padding: 30px;
  border-radius: 5px;
`;

const FormField = styled(TextField)`
  width: 100%;
`;

class SignInPage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      username: "",
      password: "",
      errorMessage: null, // fixed typo
    };
  }

  submit = async () => {
    this.setState({ errorMessage: null });
    const { username, password } = this.state;

    try {
      await this.props.userStore.signin(username, password);
      window.location.hash = "/tasks";
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong";
      this.setState({ errorMessage });
    }
  };

  goToSignUp = () => {
    window.location.hash = "/signup";
  };

  render() {
    const { errorMessage } = this.state;

    return (
      <div className="fullscreen-wrapper">
        <FormContainer>
          <Heading>Hello!</Heading>
          <p>Fill in your username and password to sign in.</p>

          {errorMessage && <ErrorMessage message={errorMessage} />}

          <div>
            <FormField
              id="outlined-username"
              label="Username"
              margin="dense"
              variant="outlined"
              onChange={(e) => this.setState({ username: e.target.value })}
            />
          </div>

          <div>
            <FormField
              id="outlined-password"
              label="Password"
              margin="dense"
              variant="outlined"
              type="password"
              onChange={(e) => this.setState({ password: e.target.value })}
            />
          </div>

          <hr />

          <div>
            <Button
              style={{ marginBottom: "10px" }}
              fullWidth
              variant="contained"
              color="primary"
              onClick={this.submit}
            >
              SIGN IN
            </Button>

            <Button fullWidth onClick={this.goToSignUp}>
              Don't have an account? Sign up now!
            </Button>
          </div>
        </FormContainer>
      </div>
    );
  }
}

// Wrap the class with inject + observer instead of decorators
export default inject("userStore", "routerStore")(observer(SignInPage));
